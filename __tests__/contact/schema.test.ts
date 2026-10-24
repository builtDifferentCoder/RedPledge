import { describe, expect, it } from "vitest";

import {
  contactFormSchema,
  SERVICE_SLUGS,
  TIMELINE_VALUES,
} from "@/lib/schema/contact";

describe("Contact Form Validation Schema", () => {
  const validPayload = {
    name: "Ada Lovelace",
    email: "ada@analyticengine.tech",
    company: "Babbage & Co",
    services: ["ai-automation", "custom-software"],
    timeline: "1-3-months",
    message:
      "We need an intelligent workflow to process high-throughput analytical data.",
    botField: "",
    turnstileToken: "valid-token-123",
  };

  it("validates a completely valid lead payload", () => {
    const result = contactFormSchema.safeParse(validPayload);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe("Ada Lovelace");
      expect(result.data.services).toEqual([
        "ai-automation",
        "custom-software",
      ]);
    }
  });

  it("fails when name is missing or too short", () => {
    const missingName = { ...validPayload, name: "" };
    const shortName = { ...validPayload, name: "A" };

    const res1 = contactFormSchema.safeParse(missingName);
    const res2 = contactFormSchema.safeParse(shortName);

    expect(res1.success).toBe(false);
    expect(res2.success).toBe(false);
    if (!res1.success) {
      expect(res1.error.issues[0]?.path).toContain("name");
    }
  });

  it("fails when email is invalid or missing", () => {
    const invalidEmail = { ...validPayload, email: "not-an-email" };
    const missingEmail = { ...validPayload, email: "" };

    const res1 = contactFormSchema.safeParse(invalidEmail);
    const res2 = contactFormSchema.safeParse(missingEmail);

    expect(res1.success).toBe(false);
    expect(res2.success).toBe(false);
    if (!res1.success) {
      expect(res1.error.issues[0]?.path).toContain("email");
    }
  });

  it("fails when company is missing or too short", () => {
    const missingCompany = { ...validPayload, company: " " };
    const res = contactFormSchema.safeParse(missingCompany);

    expect(res.success).toBe(false);
    if (!res.success) {
      expect(res.error.issues[0]?.path).toContain("company");
    }
  });

  it("fails when services array is empty or contains invalid service slug", () => {
    const emptyServices = { ...validPayload, services: [] };
    const invalidServices = {
      ...validPayload,
      services: ["crypto-mining", "web-development"],
    };

    const res1 = contactFormSchema.safeParse(emptyServices);
    const res2 = contactFormSchema.safeParse(invalidServices);

    expect(res1.success).toBe(false);
    expect(res2.success).toBe(false);
    if (!res1.success) {
      expect(res1.error.issues[0]?.path).toContain("services");
    }
    if (!res2.success) {
      expect(res2.error.issues[0]?.path).toContain("services");
    }
  });

  it("verifies every registered service slug is acceptable", () => {
    for (const slug of SERVICE_SLUGS) {
      const res = contactFormSchema.safeParse({
        ...validPayload,
        services: [slug],
      });
      expect(res.success).toBe(true);
    }
  });

  it("fails when timeline is missing or not in allowed values", () => {
    const invalidTimeline = { ...validPayload, timeline: "next-century" };
    const res = contactFormSchema.safeParse(invalidTimeline);

    expect(res.success).toBe(false);
    if (!res.success) {
      expect(res.error.issues[0]?.path).toContain("timeline");
    }
  });

  it("verifies every registered timeline value is acceptable", () => {
    for (const timeline of TIMELINE_VALUES) {
      const res = contactFormSchema.safeParse({
        ...validPayload,
        timeline,
      });
      expect(res.success).toBe(true);
    }
  });

  it("fails when message is too short (< 10 characters)", () => {
    const shortMessage = { ...validPayload, message: "Too short" };
    const res = contactFormSchema.safeParse(shortMessage);

    expect(res.success).toBe(false);
    if (!res.success) {
      expect(res.error.issues[0]?.path).toContain("message");
    }
  });

  it("ensures NO budget field exists in schema or accepted payload", () => {
    // Schema shape keys check
    const schemaShape = contactFormSchema.shape;
    expect("budget" in schemaShape).toBe(false);
    expect("price" in schemaShape).toBe(false);
  });

  it("handles optional honeypot botField cleanly", () => {
    const emptyHoneypot = { ...validPayload, botField: "" };
    const res1 = contactFormSchema.safeParse(emptyHoneypot);
    expect(res1.success).toBe(true);

    const filledHoneypot = { ...validPayload, botField: "spam-bot" };
    const res2 = contactFormSchema.safeParse(filledHoneypot);
    expect(res2.success).toBe(true);
    if (res2.success) {
      expect(res2.data.botField).toBe("spam-bot");
    }
  });
});
