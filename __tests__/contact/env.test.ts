import { describe, expect, it } from "vitest";

import { EnvValidationError, validateEnv } from "@/lib/env";

describe("Environment Variables Validation (lib/env.ts)", () => {
  const validBaseEnv = {
    NODE_ENV: "development",
    NEXT_PUBLIC_SITE_URL: "https://redpledge.com",
    MOCK_INTEGRATIONS: "1",
    CONTACT_NOTIFICATION_EMAIL: "leads@redpledge.com",
    CONTACT_FROM_EMAIL: "RedPledge <leads@redpledge.com>",
    NEXT_PUBLIC_TURNSTILE_SITE_KEY: "1x00000000000000000000AA",
    NEXT_PUBLIC_CAL_LINK: "redpledge/discovery-call",
    NEXT_PUBLIC_PLAUSIBLE_DOMAIN: "redpledge.com",
  };

  it("validates successfully with mock mode enabled", () => {
    const env = validateEnv(validBaseEnv);
    expect(env.MOCK_INTEGRATIONS).toBe(true);
    expect(env.NODE_ENV).toBe("development");
    expect(env.CONTACT_NOTIFICATION_EMAIL).toBe("leads@redpledge.com");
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
      expect((err as Error).message).toContain("NEXT_PUBLIC_SITE_URL");
    }
  });

  it("throws EnvValidationError when contact notification email is invalid", () => {
    const invalidEmailEnv = {
      ...validBaseEnv,
      CONTACT_NOTIFICATION_EMAIL: "invalid-email-format",
    };

    expect(() => validateEnv(invalidEmailEnv)).toThrow(EnvValidationError);
    try {
      validateEnv(invalidEmailEnv);
    } catch (err) {
      expect((err as Error).message).toContain("CONTACT_NOTIFICATION_EMAIL");
    }
  });

  it("fails fast in production mode when required secrets are missing without MOCK_INTEGRATIONS", () => {
    const prodMissingSecrets = {
      NODE_ENV: "production",
      NEXT_PUBLIC_SITE_URL: "https://redpledge.com",
      MOCK_INTEGRATIONS: "0",
      CONTACT_NOTIFICATION_EMAIL: "leads@redpledge.com",
      CONTACT_FROM_EMAIL: "RedPledge <leads@redpledge.com>",
    };

    expect(() => validateEnv(prodMissingSecrets)).toThrow(EnvValidationError);
    try {
      validateEnv(prodMissingSecrets);
    } catch (err) {
      const msg = (err as Error).message;
      expect(msg).toContain("RESEND_API_KEY");
      expect(msg).toContain("N8N_WEBHOOK_URL");
      expect(msg).toContain("N8N_WEBHOOK_SECRET");
      expect(msg).toContain("TURNSTILE_SECRET_KEY");
    }
  });

  it("validates successfully in production when all secrets are provided", () => {
    const prodWithSecrets = {
      NODE_ENV: "production",
      NEXT_PUBLIC_SITE_URL: "https://redpledge.com",
      MOCK_INTEGRATIONS: "0",
      RESEND_API_KEY: "re_real_key_12345",
      N8N_WEBHOOK_URL: "https://n8n.internal.redpledge.com/webhook/lead",
      N8N_WEBHOOK_SECRET: "strong-secret-key-at-least-8-chars",
      TURNSTILE_SECRET_KEY: "0x4AAAAAAATurnstileSecretKey",
      CONTACT_NOTIFICATION_EMAIL: "leads@redpledge.com",
      CONTACT_FROM_EMAIL: "RedPledge <leads@redpledge.com>",
    };

    const env = validateEnv(prodWithSecrets);
    expect(env.NODE_ENV).toBe("production");
    expect(env.RESEND_API_KEY).toBe("re_real_key_12345");
    expect(env.N8N_WEBHOOK_URL).toBe(
      "https://n8n.internal.redpledge.com/webhook/lead"
    );
  });
});
