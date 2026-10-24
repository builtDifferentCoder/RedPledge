import { describe, expect, it } from "vitest";

import { signPayload, verifySignature } from "@/lib/security/hmac";

describe("HMAC SHA-256 Webhook Security", () => {
  const secret = "super-secret-hmac-test-key-12345678";
  const payload = JSON.stringify({
    id: "test-uuid-1",
    email: "partner@example.com",
    company: "Acme Corp",
    services: ["ai-automation"],
  });

  it("computes a valid hex-encoded SHA-256 HMAC signature", () => {
    const signature = signPayload(payload, secret);
    expect(signature).toBeDefined();
    expect(typeof signature).toBe("string");
    // SHA-256 hex is exactly 64 characters
    expect(signature).toHaveLength(64);
    expect(/^[0-9a-f]{64}$/.test(signature)).toBe(true);
  });

  it("successfully verifies when signature and payload match", () => {
    const signature = signPayload(payload, secret);
    const isValid = verifySignature(payload, secret, signature);
    expect(isValid).toBe(true);
  });

  it("fails verification when payload is modified (tampered)", () => {
    const signature = signPayload(payload, secret);
    const tamperedPayload = JSON.stringify({
      id: "test-uuid-1",
      email: "hacker@example.com",
      company: "Acme Corp",
      services: ["ai-automation"],
    });

    const isValid = verifySignature(tamperedPayload, secret, signature);
    expect(isValid).toBe(false);
  });

  it("fails verification when verified with the wrong secret", () => {
    const signature = signPayload(payload, secret);
    const wrongSecret = "different-secret-key-that-does-not-match";

    const isValid = verifySignature(payload, wrongSecret, signature);
    expect(isValid).toBe(false);
  });

  it("safely rejects malformed or empty signatures without throwing exceptions", () => {
    expect(verifySignature(payload, secret, "")).toBe(false);
    expect(verifySignature(payload, secret, "not-a-hex-signature")).toBe(false);
    expect(verifySignature(payload, secret, "12345")).toBe(false);
    expect(verifySignature("", secret, "abc")).toBe(false);
    expect(verifySignature(payload, "", "abc")).toBe(false);
  });

  it("throws when signPayload is called with an empty secret", () => {
    expect(() => signPayload(payload, "")).toThrow(
      "HMAC signing secret must be provided"
    );
  });
});
