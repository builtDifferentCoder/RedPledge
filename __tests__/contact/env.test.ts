import { describe, expect, it } from "vitest";

import { EnvValidationError, validateEnv } from "@/lib/env";

describe("Environment Variables Validation (lib/env.ts)", () => {
  const validBaseEnv = {
    NODE_ENV: "development",
    NEXT_PUBLIC_SITE_URL: "https://redpledge.tech",
    MOCK_INTEGRATIONS: "1",
    CONTACT_NOTIFICATION_EMAIL: "awais@support.redpledge.tech",
    CONTACT_FROM_EMAIL: "RedPledge <awais@support.redpledge.tech>",
    NEXT_PUBLIC_TURNSTILE_SITE_KEY: "1x00000000000000000000AA",
    NEXT_PUBLIC_CAL_LINK: "redpledge/discovery-call",
  };

  it("validates successfully with mock mode enabled", () => {
    const env = validateEnv(validBaseEnv);
    expect(env.MOCK_INTEGRATIONS).toBe(true);
    expect(env.NODE_ENV).toBe("development");
    expect(env.CONTACT_NOTIFICATION_EMAIL).toBe("awais@support.redpledge.tech");
  });

  it("throws EnvValidationError with formatted message when URL is invalid", () => {
    const invalidUrlEnv = {
      ...validBaseEnv,
      NEXT_PUBLIC_SITE_URL: "not-a-valid-url",
    };

    expect(() => validateEnv(invalidUrlEnv)).toThrow(EnvValidationError);
    try {
      validateEnv(invalidUrlEnv);
    } catch (err) {
      expect(err).toBeInstanceOf(EnvValidationError);
      const message = (err as EnvValidationError).message;
      expect(message).toContain(
        "❌ Environment configuration validation failed:"
      );
      expect(message).toContain("NEXT_PUBLIC_SITE_URL");
    }
  });

  it("throws EnvValidationError when notification email is invalid", () => {
    const invalidEmailEnv = {
      ...validBaseEnv,
      CONTACT_NOTIFICATION_EMAIL: "invalid-email-address",
    };

    expect(() => validateEnv(invalidEmailEnv)).toThrow(EnvValidationError);
  });

  it("allows graceful degradation in production when secrets are not yet configured", () => {
    const prodMissingSecrets = {
      NODE_ENV: "production",
      NEXT_PUBLIC_SITE_URL: "https://redpledge.tech",
      MOCK_INTEGRATIONS: "0",
      CONTACT_NOTIFICATION_EMAIL: "awais@support.redpledge.tech",
      CONTACT_FROM_EMAIL: "RedPledge <awais@support.redpledge.tech>",
    };

    // Should not crash production startup or request parsing
    const env = validateEnv(prodMissingSecrets);
    expect(env.NODE_ENV).toBe("production");
    expect(env.RESEND_API_KEY).toBeUndefined();
    expect(env.N8N_WEBHOOK_URL).toBeUndefined();
  });

  it("validates successfully in production when all secrets are provided", () => {
    const prodWithSecrets = {
      NODE_ENV: "production",
      NEXT_PUBLIC_SITE_URL: "https://redpledge.tech",
      MOCK_INTEGRATIONS: "0",
      RESEND_API_KEY: "re_real_key_12345",
      N8N_WEBHOOK_URL: "https://n8n.internal.redpledge.tech/webhook/lead",
      N8N_WEBHOOK_SECRET: "strong-secret-key-at-least-8-chars",
      TURNSTILE_SECRET_KEY: "0x4AAAAAAATurnstileSecretKey",
      CONTACT_NOTIFICATION_EMAIL: "awais@support.redpledge.tech",
      CONTACT_FROM_EMAIL: "RedPledge <awais@support.redpledge.tech>",
    };

    const env = validateEnv(prodWithSecrets);
    expect(env.NODE_ENV).toBe("production");
    expect(env.RESEND_API_KEY).toBe("re_real_key_12345");
    expect(env.N8N_WEBHOOK_URL).toBe(
      "https://n8n.internal.redpledge.tech/webhook/lead"
    );
  });
});
