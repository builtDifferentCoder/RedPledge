import fs from "node:fs";
import path from "node:path";

import matter from "gray-matter";

import { SHOW_UNVERIFIED_CLAIMS } from "@/lib/claims-config";

import { type WorkEntry, WorkFrontmatterSchema } from "./schema";

export * from "./schema";

const WORK_DIRECTORY = path.join(process.cwd(), "content/work");

/**
 * Checks whether draft case studies should be visible.
 * Drafts are excluded from production builds, sitemaps, and homepage
 * unless an environment preview flag is enabled.
 */
export function shouldIncludeDrafts(): boolean {
  return (
    process.env.ENABLE_DRAFTS === "true" ||
    process.env.PREVIEW_MODE === "true" ||
    process.env.NEXT_PUBLIC_PREVIEW_MODE === "true"
  );
}

/**
 * Reads and parses all MDX work case studies in /content/work.
 */
export function getAllWorkEntries(options?: {
  includeDrafts?: boolean;
  includeUnverified?: boolean;
}): WorkEntry[] {
  if (!fs.existsSync(WORK_DIRECTORY)) {
    return [];
  }

  const includeDrafts = options?.includeDrafts ?? shouldIncludeDrafts();
  const includeUnverified =
    options?.includeUnverified ?? SHOW_UNVERIFIED_CLAIMS;
  const fileNames = fs
    .readdirSync(WORK_DIRECTORY)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"));

  const entries: WorkEntry[] = [];

  for (const fileName of fileNames) {
    const slug = fileName.replace(/\.mdx?$/, "");

    // {{VERIFY}} Unconfirmed client case study (Nexus Health Systems) hidden pending verification
    if (!includeUnverified && slug === "nexus-health-portal") {
      continue;
    }

    const fullPath = path.join(WORK_DIRECTORY, fileName);
    const fileContents = fs.readFileSync(fullPath, "utf8");

    const { data, content } = matter(fileContents);
    const frontmatter = WorkFrontmatterSchema.parse(data);

    if (!includeDrafts && frontmatter.draft) {
      continue;
    }

    entries.push({
      ...frontmatter,
      slug,
      content,
    });
  }

  // Sort by year descending (latest first)
  return entries.sort((a, b) => b.year - a.year);
}

/**
 * Returns strictly published work entries (draft: false), regardless of preview env flags.
 */
export function getPublishedWorkEntries(options?: {
  includeUnverified?: boolean;
}): WorkEntry[] {
  return getAllWorkEntries({
    includeDrafts: false,
    includeUnverified: options?.includeUnverified,
  });
}

/**
 * Retrieves a single work case study by slug.
 */
export function getWorkEntryBySlug(
  slug: string,
  options?: { includeDrafts?: boolean; includeUnverified?: boolean }
): WorkEntry | undefined {
  const includeUnverified =
    options?.includeUnverified ?? SHOW_UNVERIFIED_CLAIMS;

  // {{VERIFY}} Unconfirmed client case study (Nexus Health Systems) hidden pending verification
  if (!includeUnverified && slug === "nexus-health-portal") {
    return undefined;
  }

  const includeDrafts = options?.includeDrafts ?? shouldIncludeDrafts();
  const filePathMdx = path.join(WORK_DIRECTORY, `${slug}.mdx`);
  const filePathMd = path.join(WORK_DIRECTORY, `${slug}.md`);

  const fullPath = fs.existsSync(filePathMdx)
    ? filePathMdx
    : fs.existsSync(filePathMd)
      ? filePathMd
      : null;

  if (!fullPath) {
    return undefined;
  }

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);
  const frontmatter = WorkFrontmatterSchema.parse(data);

  if (!includeDrafts && frontmatter.draft) {
    return undefined;
  }

  return {
    ...frontmatter,
    slug,
    content,
  };
}

/**
 * Returns slugs for routing.
 */
export function getAllWorkSlugs(options?: {
  includeDrafts?: boolean;
  includeUnverified?: boolean;
}): string[] {
  return getAllWorkEntries(options).map((entry) => entry.slug);
}

/**
 * Returns published work formatted for the homepage SelectedWorkSection.
 * Drafts are excluded unless preview mode is active.
 */
export function getHomepageSelectedWork() {
  const entries = getAllWorkEntries();
  const cardVariants: Array<"paper" | "sun" | "mint" | "blush"> = [
    "paper",
    "sun",
    "mint",
    "blush",
  ];

  return entries.map((entry, index) => {
    const outcomeMetric =
      typeof entry.outcome === "string"
        ? entry.outcome
        : entry.outcome?.metric || "Production Impact";

    return {
      slug: entry.slug,
      title: entry.title,
      client: entry.client,
      category: entry.services[0] || "Custom Software",
      summary: entry.summary,
      metric: outcomeMetric,
      tags: entry.stack,
      cardVariant: cardVariants[index % cardVariants.length] || "paper",
    };
  });
}
