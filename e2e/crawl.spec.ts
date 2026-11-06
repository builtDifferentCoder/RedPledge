import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("Sitemap Crawl, Metadata & Internal Link Verification", () => {
  // Allow sufficient time to crawl all routes and run axe analysis
  test.setTimeout(180_000);

  test("crawls all sitemap URLs, validates metadata, runs axe, and verifies internal links", async ({
    page,
    request,
  }) => {
    // 1. Fetch /sitemap.xml
    const sitemapResponse = await request.get("/sitemap.xml");
    expect(sitemapResponse.status()).toBe(200);

    const xmlText = await sitemapResponse.text();
    const locMatches = [...xmlText.matchAll(/<loc>(.*?)<\/loc>/g)];
    const urls = locMatches.map((match) => match[1]);

    expect(urls.length).toBeGreaterThan(0);

    const visitedPaths = new Set<string>();
    const discoveredInternalLinks = new Set<string>();

    for (const url of urls) {
      const parsedUrl = new URL(url);
      const pathname = parsedUrl.pathname || "/";

      visitedPaths.add(pathname);

      // Navigate to route
      const response = await page.goto(pathname);
      expect(response?.status()).toBe(200);
      await page.waitForLoadState("networkidle");

      // Exactly one h1
      const h1Elements = page.getByRole("heading", { level: 1 });
      await expect(h1Elements).toHaveCount(1);
      const h1Text = await h1Elements.innerText();
      expect(h1Text.trim().length).toBeGreaterThan(0);

      // Non-empty title
      const pageTitle = await page.title();
      expect(pageTitle.trim().length).toBeGreaterThan(0);

      // Non-empty meta description
      const metaDescription = page.locator('meta[name="description"]');
      await expect(metaDescription).toHaveCount(1);
      const descContent = await metaDescription.getAttribute("content");
      expect(descContent?.trim().length).toBeGreaterThan(0);

      // Canonical URL present and valid
      const canonical = page.locator('link[rel="canonical"]');
      await expect(canonical).toHaveCount(1);
      const canonicalHref = await canonical.getAttribute("href");
      expect(canonicalHref).toBeTruthy();
      expect(canonicalHref?.trim().length).toBeGreaterThan(0);

      // Zero axe accessibility violations (excluding third-party embedded iframes like Cal.com)
      const axeResults = await new AxeBuilder({ page })
        .exclude("iframe")
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(axeResults.violations).toEqual([]);

      // Collect all internal links on page
      const pageLinks = await page.$$eval(
        "a[href]",
        (elements) =>
          elements
            .map((el) => el.getAttribute("href"))
            .filter(Boolean) as string[]
      );

      for (const href of pageLinks) {
        if (
          href.startsWith("/") &&
          !href.startsWith("//") &&
          !href.startsWith("/#") &&
          !href.startsWith("/api") &&
          !href.startsWith("/styleguide")
        ) {
          const cleanPath = href.split("#")[0].split("?")[0];
          if (cleanPath && cleanPath.length > 0) {
            discoveredInternalLinks.add(cleanPath);
          }
        }
      }
    }

    // 2. Internal link checker: assert every discovered link returns < 400
    expect(discoveredInternalLinks.size).toBeGreaterThan(0);

    for (const link of discoveredInternalLinks) {
      const linkResponse = await request.get(link);
      expect(
        linkResponse.status(),
        `Internal link "${link}" returned status ${linkResponse.status()}`
      ).toBeLessThan(400);
    }
  });
});
