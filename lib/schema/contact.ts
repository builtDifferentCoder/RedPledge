import { z } from "zod";

export const SERVICE_OPTIONS = [
  { id: "ai-automation", label: "AI & Workflow Automation" },
  { id: "web-development", label: "Web Development & SaaS" },
  { id: "app-development", label: "Mobile & App Development" },
  { id: "custom-software", label: "Custom Software & APIs" },
  { id: "support-maintenance", label: "Ongoing Support & Maintenance" },
] as const;

export const SERVICE_SLUGS = SERVICE_OPTIONS.map((s) => s.id) as [
  string,
  ...string[],
];

export const TIMELINE_OPTIONS = [
  { value: "asap", label: "ASAP (Within 2 weeks)" },
  { value: "1-3-months", label: "1 to 3 months" },
  { value: "3-6-months", label: "3 to 6 months" },
  { value: "exploratory", label: "Exploratory / Planning" },
] as const;

export const TIMELINE_VALUES = TIMELINE_OPTIONS.map((t) => t.value) as [
  string,
  ...string[],
];

/**
 * Shared Contact Form Validation Schema
 * Used by React Hook Form on the client and Next.js route handler on the server.
 * Note: Intentionally omits budget field per agency design.
 */
export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name cannot exceed 100 characters"),

  email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .max(120, "Email cannot exceed 120 characters"),

  company: z
    .string()
    .trim()
    .min(2, "Company name must be at least 2 characters")
    .max(100, "Company name cannot exceed 100 characters"),

  services: z
    .array(z.string())
    .min(1, "Please select at least one service of interest")
    .refine((selected) => selected.every((s) => SERVICE_SLUGS.includes(s)), {
      message: "One or more selected services are invalid",
    }),

  timeline: z.enum(TIMELINE_VALUES, {
    message: "Please select an estimated project timeline",
  }),

  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(3000, "Message cannot exceed 3,000 characters"),

  // Honeypot field (hidden from legitimate users, must remain empty)
  botField: z.string().optional(),

  // Cloudflare Turnstile verification token
  turnstileToken: z.string().optional(),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
