import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { POST } from "@/app/api/contact/route";
import * as contactDelivery from "@/lib/contact-delivery";
import { contactRateLimiter } from "@/lib/rate-limiter";
import * as turnstile from "@/lib/turnstile";

describe("Contact API Route Handler (/api/contact)", () => {
  const validLeadBody = {
    name: "Eleanor Vance",
    email: "eleanor@blackmesa.tech",
    company: "Black Mesa Systems",
    services: ["ai-automation", "custom-software"],
    timeline: "1-3-months",
    message: "We need automated telemetry ingestion and workflow dispatching.",
    botField: "",
    turnstileToken: "mock-valid-turnstile-token",
  };

  beforeEach(() => {
    vi.restoreAllMocks();
    contactRateLimiter.reset();
    delete process.env.TEST_MOCK_RESEND_FAIL;
    delete process.env.TEST_MOCK_N8N_FAIL;
  });

  afterEach(() => {
    vi.restoreAllMocks();
    contactRateLimiter.reset();
    delete process.env.TEST_MOCK_RESEND_FAIL;
    delete process.env.TEST_MOCK_N8N_FAIL;
  });

  function createRequest(
    body: unknown,
    headers: Record<string, string> = {}
  ): NextRequest {
    return new NextRequest("http://localhost:3000/api/contact", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-forwarded-for": "198.51.100.5",
        ...headers,
      },
      body: JSON.stringify(body),
    });
  }

  it("valid payload gives 200 and calls both Resend and n8n webhook", async () => {
    const emailSpy = vi.spyOn(contactDelivery, "sendLeadEmail");
    const n8nSpy = vi.spyOn(contactDelivery, "sendLeadToN8n");

    const req = createRequest(validLeadBody);
    const res = await POST(req);
    const json = await res.json();

    expect(res.status).toBe(200);
    expect(json.success).toBe(true);
    expect(json.leadId).toBeDefined();
    expect(emailSpy).toHaveBeenCalledTimes(1);
    expect(n8nSpy).toHaveBeenCalledTimes(1);

    const emailArg = emailSpy.mock.calls[0]?.[0];
    expect(emailArg?.name).toBe("Eleanor Vance");
    expect(emailArg?.company).toBe("Black Mesa Systems");
  });

  it("invalid schema gives 400", async () => {
    const invalidBody = {
      name: "",
      email: "invalid-email",
      company: "",
      services: [],
      message: "short",
    };

    const req = createRequest(invalidBody);
    const res = await POST(req);
    const json = await res.json();

    expect(res.status).toBe(400);
    expect(json.success).toBe(false);
    expect(json.error).toBe("Invalid form submission data.");
    expect(json.issues).toBeDefined();
  });

  it("filled honeypot returns 200 without sending anything to Resend or n8n", async () => {
    const emailSpy = vi.spyOn(contactDelivery, "sendLeadEmail");
    const n8nSpy = vi.spyOn(contactDelivery, "sendLeadToN8n");

    const honeypotBody = {
      ...validLeadBody,
      botField: "automated_spam_bot_field_value",
    };

    const req = createRequest(honeypotBody);
    const res = await POST(req);
    const json = await res.json();

    expect(res.status).toBe(200);
    expect(json.success).toBe(true);
    // Crucial check: neither email nor webhook must be invoked!
    expect(emailSpy).not.toHaveBeenCalled();
    expect(n8nSpy).not.toHaveBeenCalled();
  });

  it("failed Turnstile verification gives 400", async () => {
    vi.spyOn(turnstile, "verifyTurnstileToken").mockResolvedValue({
      success: false,
      error: "Security challenge verification failed",
    });

    const failedTurnstileBody = {
      ...validLeadBody,
      turnstileToken: "mock-failed-token",
    };

    const req = createRequest(failedTurnstileBody);
    const res = await POST(req);
    const json = await res.json();

    expect(res.status).toBe(400);
    expect(json.success).toBe(false);
    expect(json.error).toContain("Security challenge verification failed");
  });

  it("n8n down plus email OK gives 200 and logs partial delivery", async () => {
    process.env.TEST_MOCK_N8N_FAIL = "true";

    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});

    const req = createRequest(validLeadBody);
    const res = await POST(req);
    const json = await res.json();

    expect(res.status).toBe(200);
    expect(json.success).toBe(true);
    expect(json.message).toContain("received");
    expect(warnSpy).toHaveBeenCalled();
  });

  it("both Resend and n8n down gives 502 with friendly message", async () => {
    process.env.TEST_MOCK_RESEND_FAIL = "true";
    process.env.TEST_MOCK_N8N_FAIL = "true";

    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    const req = createRequest(validLeadBody);
    const res = await POST(req);
    const json = await res.json();

    expect(res.status).toBe(502);
    expect(json.success).toBe(false);
    expect(json.error).toContain("unable to process your inquiry");
    expect(errorSpy).toHaveBeenCalled();
  });

  it("over the rate limit gives 429 with Retry-After header", async () => {
    const rateLimitIp = "203.0.113.88";

    // Exhaust limit (5 allowed)
    for (let i = 0; i < 5; i++) {
      const allowedReq = createRequest(validLeadBody, {
        "x-forwarded-for": rateLimitIp,
      });
      const allowedRes = await POST(allowedReq);
      expect(allowedRes.status).toBe(200);
    }

    // 6th request from the same IP must be rejected with 429
    const blockedReq = createRequest(validLeadBody, {
      "x-forwarded-for": rateLimitIp,
    });
    const blockedRes = await POST(blockedReq);
    const json = await blockedRes.json();

    expect(blockedRes.status).toBe(429);
    expect(json.success).toBe(false);
    expect(json.error).toContain("Too many requests");
    expect(blockedRes.headers.get("Retry-After")).toBeDefined();
  });
});
