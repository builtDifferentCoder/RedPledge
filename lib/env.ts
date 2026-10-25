import { z } from "zod";

export class EnvValidationError extends Error {
  constructor(public zodError: z.ZodError) {
    const fieldErrors = zodError.flatten().fieldErrors as Record<
      string,
      string[] | undefined
    >;
    const formatted = Object.entries(fieldErrors)
      .map(([variable, issues]) => `  - ${variable}: ${issues?.join(", ")}`)
      .join("\n");
    super(`❌ Environment configuration validation failed:\n${formatted}`);
    this.name = "EnvValidationError";
  }
}

export const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
  NEXT_PUBLIC_SITE_URL: z
    .string()
    .url("NEXT_PUBLIC_SITE_URL must be a valid URL")
    .default("http://localhost:3000"),
  MOCK_INTEGRATIONS: z
    .string()
    .optional()
    .transform((val) => val === "1" || val === "true"),

  // Resend email delivery (optional in dev/prod with graceful fallback)
  RESEND_API_KEY: z.string().optional(),
  CONTACT_NOTIFICATION_EMAIL: z
    .string()
    .email("CONTACT_NOTIFICATION_EMAIL must be a valid email address")
    .default("awais@support.redpledge.tech"),
  CONTACT_FROM_EMAIL: z
    .string()
    .default("RedPledge <awais@support.redpledge.tech>"),

  // n8n Webhook (optional in dev/prod with graceful fallback)
  N8N_WEBHOOK_URL: z
    .string()
    .url("N8N_WEBHOOK_URL must be a valid webhook URL")
    .optional()
    .or(z.literal("")),
  N8N_WEBHOOK_SECRET: z
    .string()
    .min(8, "N8N_WEBHOOK_SECRET must be at least 8 characters long")
    .optional()
    .or(z.literal("")),

  // Cloudflare Turnstile
  TURNSTILE_SECRET_KEY: z.string().optional(),
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: z
    .string()
    .default("1x00000000000000000000AA"),

  // Cal.com
  NEXT_PUBLIC_CAL_LINK: z.string().default("redpledge/discovery-call"),
});

export type ValidatedEnv = z.infer<typeof envSchema>;

/**
 * Validates the provided raw environment record against the schema.
 * Throws EnvValidationError if validation fails.
 */
export function validateEnv(
  rawEnv: Record<string, string | undefined> = process.env
): ValidatedEnv {
  const result = envSchema.safeParse(rawEnv);
  if (!result.success) {
    throw new EnvValidationError(result.error);
  }

  // Helpful server-side warning if no delivery integrations are configured in production
  if (
    result.data.NODE_ENV === "production" &&
    !result.data.MOCK_INTEGRATIONS &&
    !result.data.RESEND_API_KEY &&
    !result.data.N8N_WEBHOOK_URL
  ) {
    console.warn(
      "[ENV_WARNING] Neither RESEND_API_KEY nor N8N_WEBHOOK_URL is configured in production. Lead submissions will respond with fallback contact info."
    );
  }

  return result.data;
}

let cachedEnv: ValidatedEnv | null = null;

/**
 * Returns validated environment variables, caching the result in runtime.
 */
export function getEnv(): ValidatedEnv {
  if (!cachedEnv || process.env.NODE_ENV === "test") {
    cachedEnv = validateEnv(process.env);
  }
  return cachedEnv;
}
