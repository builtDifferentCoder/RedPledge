import { z } from "zod";

export const ProcessStepSchema = z.object({
  stepNumber: z.number().int().positive(),
  title: z.string().min(1),
  description: z.string().min(1),
  deliverables: z.array(z.string().min(1)).optional(),
});

export const ServiceFaqSchema = z.object({
  question: z.string().min(1),
  answer: z.string().min(1),
});

export const WhatWeBuildItemSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  features: z.array(z.string().min(1)).optional(),
});

export const TechStackItemSchema = z.object({
  name: z.string().min(1),
  category: z.string().min(1),
});

export const ProblemStatementSchema = z.object({
  headline: z.string().min(1),
  description: z.string().min(1),
  painPoints: z.array(z.string().min(1)).min(1),
});

export const AccentColorTokenSchema = z.enum([
  "sun",
  "mint",
  "blush",
  "paper",
  "coral",
  "pink",
  "red",
  "maroon",
]);

export const ServiceDetailSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  oneLinePitch: z.string().min(1),
  problem: ProblemStatementSchema,
  whatWeBuild: z.array(WhatWeBuildItemSchema).min(1),
  processSteps: z.array(ProcessStepSchema).min(1),
  stack: z.array(TechStackItemSchema).min(1),
  faqs: z.array(ServiceFaqSchema).min(1),
  relatedWorkSlugs: z.array(z.string().min(1)),
  accentColorToken: AccentColorTokenSchema,
});

export type ProcessStep = z.infer<typeof ProcessStepSchema>;
export type ServiceFaq = z.infer<typeof ServiceFaqSchema>;
export type WhatWeBuildItem = z.infer<typeof WhatWeBuildItemSchema>;
export type TechStackItem = z.infer<typeof TechStackItemSchema>;
export type ProblemStatement = z.infer<typeof ProblemStatementSchema>;
export type AccentColorToken = z.infer<typeof AccentColorTokenSchema>;
export type ServiceDetail = z.infer<typeof ServiceDetailSchema>;
