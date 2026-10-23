import { z } from "zod";

export const WorkOutcomeSchema = z.object({
  metric: z.string().optional(),
  label: z.string().optional(),
  description: z.string().optional(),
});

export const WorkFrontmatterSchema = z.object({
  title: z.string().min(1, "Title is required"),
  client: z.string().min(1, "Client name is required"),
  summary: z.string().min(1, "Summary is required"),
  services: z
    .array(z.string().min(1))
    .min(1, "At least one service is required"),
  stack: z
    .array(z.string().min(1))
    .min(1, "At least one tech stack item is required"),
  year: z.number().int().min(2000).max(2100),
  outcome: z.union([z.string(), WorkOutcomeSchema]).optional(),
  coverImage: z.string().min(1, "Cover image path is required"),
  draft: z.boolean(),
  industry: z.string().optional(),
});

export const WorkEntrySchema = WorkFrontmatterSchema.extend({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  content: z.string(),
});

export type WorkOutcome = z.infer<typeof WorkOutcomeSchema>;
export type WorkFrontmatter = z.infer<typeof WorkFrontmatterSchema>;
export type WorkEntry = z.infer<typeof WorkEntrySchema>;
