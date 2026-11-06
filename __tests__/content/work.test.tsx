import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";

import sitemap from "@/app/sitemap";
import { LegalTodoBanner } from "@/components/legal/LegalTodoBanner";
import { MdxContent } from "@/components/work/MdxContent";
import { WorkDetailTemplate } from "@/components/work/WorkDetailTemplate";
import {
  getAllWorkEntries,
  getAllWorkSlugs,
  getPublishedWorkEntries,
  getWorkEntryBySlug,
  shouldIncludeDrafts,
  WorkFrontmatterSchema,
} from "@/content/work";

describe("Work & Case Studies Content & Schema Tests", () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    process.env = { ...originalEnv };
    delete process.env.ENABLE_DRAFTS;
    delete process.env.PREVIEW_MODE;
    delete process.env.NEXT_PUBLIC_PREVIEW_MODE;
  });

  afterEach(() => {
    process.env = { ...originalEnv };
  });

  it("validates that all MDX frontmatter passes WorkFrontmatterSchema", () => {
    const allEntries = getAllWorkEntries({
      includeDrafts: true,
      includeUnverified: true,
    });
    expect(allEntries.length).toBeGreaterThanOrEqual(5);

    for (const entry of allEntries) {
      const parsed = WorkFrontmatterSchema.safeParse(entry);
      expect(parsed.success).toBe(true);
      if (parsed.success) {
        expect(parsed.data.title).toBeTruthy();
        expect(parsed.data.client).toBeTruthy();
        expect(parsed.data.summary).toBeTruthy();
        expect(parsed.data.services.length).toBeGreaterThan(0);
        expect(parsed.data.stack.length).toBeGreaterThan(0);
        expect(parsed.data.year).toBeGreaterThanOrEqual(2020);
        expect(typeof parsed.data.draft).toBe("boolean");
        expect(parsed.data.coverImage).toBeTruthy();
      }
    }
  });

  it("fails validation when required frontmatter fields are missing", () => {
    const invalidData = {
      title: "Missing fields",
      client: "ACME Corp",
      // missing summary, services, stack, year, draft, coverImage
    };
    const parsed = WorkFrontmatterSchema.safeParse(invalidData);
    expect(parsed.success).toBe(false);
  });

  it("excludes draft entries and respects unverified claims filtering", () => {
    const published = getPublishedWorkEntries();
    expect(published.every((entry) => entry.draft === false)).toBe(true);

    // The 3 placeholder case studies must be marked as draft
    const all = getAllWorkEntries({
      includeDrafts: true,
      includeUnverified: true,
    });
    const draftSlugs = all.filter((w) => w.draft).map((w) => w.slug);
    expect(draftSlugs).toContain("apex-fintech-pipeline");
    expect(draftSlugs).toContain("cloudscale-saas-platform");
    expect(draftSlugs).toContain("pulse-field-operations");

    // Published list should NOT contain any of the 3 draft placeholders
    const publishedSlugs = published.map((w) => w.slug);
    expect(publishedSlugs).not.toContain("apex-fintech-pipeline");
    expect(publishedSlugs).not.toContain("cloudscale-saas-platform");
    expect(publishedSlugs).not.toContain("pulse-field-operations");

    // Published list includes verified non-draft entries
    expect(publishedSlugs).toContain("pubmed-researchminer");
    expect(publishedSlugs).toContain("nexus-health-portal");

    // When explicitly filtering out unverified, nexus-health-portal is excluded
    const publishedWithoutUnverified = getPublishedWorkEntries({
      includeUnverified: false,
    }).map((w) => w.slug);
    expect(publishedWithoutUnverified).not.toContain("nexus-health-portal");
    expect(publishedWithoutUnverified).toContain("pubmed-researchminer");
  });

  it("includes draft entries when preview environment flag is set", () => {
    expect(shouldIncludeDrafts()).toBe(false);

    process.env.ENABLE_DRAFTS = "true";
    expect(shouldIncludeDrafts()).toBe(true);

    const entriesWithDrafts = getAllWorkEntries({ includeUnverified: true });
    const slugs = entriesWithDrafts.map((w) => w.slug);
    expect(slugs).toContain("apex-fintech-pipeline");
    expect(slugs).toContain("cloudscale-saas-platform");
    expect(slugs).toContain("pulse-field-operations");
  });

  it("excludes drafts from sitemap data while including published entries", () => {
    delete process.env.ENABLE_DRAFTS;
    delete process.env.PREVIEW_MODE;

    const sitemapEntries = sitemap();
    const urls = sitemapEntries.map((e) => e.url);

    // Should include static pages
    expect(urls.some((u) => u.endsWith("/work"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/about"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/industries"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/privacy"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/terms"))).toBe(true);

    // Published case studies must be in sitemap
    expect(urls.some((u) => u.includes("/work/pubmed-researchminer"))).toBe(
      true
    );
    expect(urls.some((u) => u.includes("/work/nexus-health-portal"))).toBe(
      true
    );

    // Draft placeholders must NOT be in sitemap
    expect(urls.some((u) => u.includes("/work/apex-fintech-pipeline"))).toBe(
      false
    );
    expect(urls.some((u) => u.includes("/work/cloudscale-saas-platform"))).toBe(
      false
    );
    expect(urls.some((u) => u.includes("/work/pulse-field-operations"))).toBe(
      false
    );
  });

  it("retrieves published work entry by slug correctly with verification flag", () => {
    // Verified lookup retrieves nexus-health-portal
    const defaultLookup = getWorkEntryBySlug("nexus-health-portal");
    expect(defaultLookup).toBeDefined();
    expect(defaultLookup?.slug).toBe("nexus-health-portal");

    // When includeUnverified: false is explicitly passed, it returns undefined
    const unverifiedHidden = getWorkEntryBySlug("nexus-health-portal", {
      includeUnverified: false,
    });
    expect(unverifiedHidden).toBeUndefined();

    // pubmed-researchminer is published and always retrieved
    const pubmed = getWorkEntryBySlug("pubmed-researchminer");
    expect(pubmed).toBeDefined();
    expect(pubmed?.slug).toBe("pubmed-researchminer");
    expect(pubmed?.draft).toBe(false);

    // Attempting to retrieve a draft without preview mode returns undefined
    const draft = getWorkEntryBySlug("apex-fintech-pipeline");
    expect(draft).toBeUndefined();

    // With includeDrafts: true, it is returned
    const draftWithFlag = getWorkEntryBySlug("apex-fintech-pipeline", {
      includeDrafts: true,
      includeUnverified: true,
    });
    expect(draftWithFlag).toBeDefined();
    expect(draftWithFlag?.slug).toBe("apex-fintech-pipeline");
  });

  it("returns work slugs with getAllWorkSlugs based on verification", () => {
    const publishedSlugs = getAllWorkSlugs({ includeDrafts: false });
    expect(publishedSlugs).toContain("pubmed-researchminer");
    expect(publishedSlugs).toContain("nexus-health-portal");
    expect(publishedSlugs).not.toContain("apex-fintech-pipeline");

    const withoutUnverifiedSlugs = getAllWorkSlugs({
      includeDrafts: false,
      includeUnverified: false,
    });
    expect(withoutUnverifiedSlugs).toContain("pubmed-researchminer");
    expect(withoutUnverifiedSlugs).not.toContain("nexus-health-portal");

    const allSlugs = getAllWorkSlugs({
      includeDrafts: true,
      includeUnverified: true,
    });
    expect(allSlugs.length).toBeGreaterThanOrEqual(5);
    expect(allSlugs).toContain("nexus-health-portal");
    expect(allSlugs).toContain("pubmed-researchminer");
    expect(allSlugs).toContain("apex-fintech-pipeline");
  });
});

describe("MDX Rendering & Accessibility Unit Tests", () => {
  it("renders headings, paragraphs, lists, and images via MdxContent", async () => {
    const source = `
## Problem
This is the problem statement paragraph.

## Solution
We engineered a clean solution.

![Sample Diagram](/brand/redledge-logo-full.svg)

## Stack
- Next.js
- TypeScript

## Outcome
High impact delivery.
`;

    const { container } = render(await MdxContent({ source }));

    expect(
      screen.getByRole("heading", { level: 2, name: "Problem" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Solution" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Stack" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Outcome" })
    ).toBeInTheDocument();

    const img = screen.getByRole("img", { name: "Sample Diagram" });
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", "/brand/redledge-logo-full.svg");

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it("renders full WorkDetailTemplate with exactly one h1 and passes axe audit", async () => {
    const fixture = getWorkEntryBySlug("nexus-health-portal", {
      includeDrafts: true,
      includeUnverified: true,
    });
    expect(fixture).toBeDefined();
    if (!fixture) return;

    const mdxContent = await MdxContent({ source: fixture.content });

    const { container } = render(
      <main id="main-content">
        <WorkDetailTemplate work={fixture}>{mdxContent}</WorkDetailTemplate>
      </main>
    );

    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1).toHaveTextContent(fixture.title);

    expect(
      screen.getByRole("navigation", { name: "Breadcrumb" })
    ).toBeInTheDocument();
    expect(screen.getByText(fixture.client)).toBeInTheDocument();

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});

describe("Legal TODO Banner Unit Tests", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("renders the TODO banner in development", () => {
    vi.stubEnv("NODE_ENV", "development");
    render(<LegalTodoBanner />);
    expect(screen.getByTestId("legal-todo-banner")).toBeInTheDocument();
    expect(
      screen.getByText(/must undergo formal legal review/i)
    ).toBeInTheDocument();
  });

  it("does not render the TODO banner in production", () => {
    vi.stubEnv("NODE_ENV", "production");
    const { container } = render(<LegalTodoBanner />);
    expect(screen.queryByTestId("legal-todo-banner")).toBeNull();
    expect(container.firstChild).toBeNull();
  });
});
