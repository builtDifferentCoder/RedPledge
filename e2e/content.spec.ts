import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("Phase 7 Content & Routes End-to-End Suite", () => {
  test.describe("Work Overview Page (/work)", () => {
    test("renders single h1, published case studies, excludes drafts, and passes axe audit", async ({
      page,
    }) => {
      await page.goto("/work");
      await page.waitForLoadState("networkidle");

      // Verify single h1
      const h1 = page.getByRole("heading", { level: 1 });
      await expect(h1).toHaveCount(1);
      await expect(h1).toHaveText("Our Engineering Work & Case Studies");

      // Verify title
      await expect(page).toHaveTitle(/Case Studies.*RedPledge/i);

      // Verify published fixture case study is visible
      const publishedCard = page.getByRole("heading", {
        level: 3,
        name: "Secure Patient Telemetry & Scheduling Portal",
      });
      await expect(publishedCard).toBeVisible();

      // Verify draft placeholders are NOT visible on production /work
      await expect(page.getByText("Apex Capital (UK)")).not.toBeVisible();
      await expect(page.getByText("CloudScale Inc (US)")).not.toBeVisible();

      // Working primary CTA
      const heroPrimaryCta = page
        .locator("main")
        .getByRole("link", { name: /start a project/i })
        .first();
      await expect(heroPrimaryCta).toBeVisible();
      await heroPrimaryCta.click();
      await expect(page).toHaveURL(/\/contact/);

      // Back to /work for accessibility scan
      await page.goto("/work");
      await page.waitForLoadState("networkidle");

      const accessibilityResults = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(accessibilityResults.violations).toEqual([]);
    });
  });

  test.describe("Published Fixture Case Study (/work/nexus-health-portal)", () => {
    test("renders single h1, Problem, Solution, Stack, Outcome, image, and passes axe audit", async ({
      page,
    }) => {
      const response = await page.goto("/work/nexus-health-portal");
      expect(response?.status()).toBe(200);
      await page.waitForLoadState("networkidle");

      // Exactly one h1
      const h1 = page.getByRole("heading", { level: 1 });
      await expect(h1).toHaveCount(1);
      await expect(h1).toHaveText(
        "Secure Patient Telemetry & Scheduling Portal"
      );

      // Core template sections
      await expect(
        page.getByRole("heading", { level: 2, name: "Problem", exact: true })
      ).toBeVisible();
      await expect(
        page.getByRole("heading", { level: 2, name: "Solution", exact: true })
      ).toBeVisible();
      await expect(
        page.getByRole("heading", { level: 2, name: "Stack", exact: true })
      ).toBeVisible();
      await expect(
        page.getByRole("heading", { level: 2, name: "Outcome", exact: true })
      ).toBeVisible();

      // Verify image in MDX is rendered
      const mdxImage = page.getByRole("img", {
        name: "Portal Architecture Diagram",
      });
      await expect(mdxImage).toBeVisible();

      // Breadcrumb navigation
      const breadcrumb = page.getByRole("navigation", {
        name: "Breadcrumb",
      });
      await expect(breadcrumb).toBeVisible();
      await expect(
        breadcrumb.getByRole("link", { name: "Work" })
      ).toHaveAttribute("href", "/work");

      // Working CTA on case study page
      const ctaLink = page
        .locator("main")
        .getByRole("link", { name: /start a project/i })
        .first();
      await expect(ctaLink).toBeVisible();

      // Axe accessibility check
      const accessibilityResults = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(accessibilityResults.violations).toEqual([]);
    });

    test("draft case study returns 404 HTTP status code in production", async ({
      page,
    }) => {
      const response = await page.goto("/work/apex-fintech-pipeline");
      expect(response?.status()).toBe(404);

      const heading = page.getByRole("heading", { name: /page not found/i });
      await expect(heading).toBeVisible();
    });
  });

  test.describe("About Page (/about)", () => {
    test("renders single h1, mission, process, team, working CTA, and passes axe audit", async ({
      page,
    }) => {
      await page.goto("/about");
      await page.waitForLoadState("networkidle");

      // Exactly one h1
      const h1 = page.getByRole("heading", { level: 1 });
      await expect(h1).toHaveCount(1);
      await expect(h1).toHaveText(
        "Engineering Rigor Without the Corporate Overhead"
      );

      // Sections
      await expect(
        page.getByRole("heading", {
          level: 2,
          name: "What Sets RedPledge Apart",
        })
      ).toBeVisible();
      await expect(
        page.getByRole("heading", { level: 2, name: "How We Deliver Projects" })
      ).toBeVisible();
      await expect(
        page.getByRole("heading", {
          level: 2,
          name: "Senior Engineering Disciplines",
        })
      ).toBeVisible();

      // Working CTA
      const primaryCta = page
        .locator("main")
        .getByRole("link", { name: /start a project/i })
        .first();
      await expect(primaryCta).toBeVisible();
      await primaryCta.click();
      await expect(page).toHaveURL(/\/contact/);

      // Back to /about for axe audit
      await page.goto("/about");
      await page.waitForLoadState("networkidle");

      const accessibilityResults = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(accessibilityResults.violations).toEqual([]);
    });
  });

  test.describe("Industries Page (/industries)", () => {
    test("renders single h1, active industries, hides unpublished ones, and passes axe audit", async ({
      page,
    }) => {
      await page.goto("/industries");
      await page.waitForLoadState("networkidle");

      // Single h1
      const h1 = page.getByRole("heading", { level: 1 });
      await expect(h1).toHaveCount(1);
      await expect(h1).toHaveText("Industries & Domains We Engineer For");

      // Health & Life Sciences should be visible (published case study exists)
      await expect(
        page.getByRole("heading", {
          level: 3,
          name: "Health & Life Sciences",
        })
      ).toBeVisible();

      // Developer Infrastructure should be hidden (no published case studies)
      await expect(
        page.getByRole("heading", {
          level: 3,
          name: "Developer Infrastructure",
        })
      ).not.toBeVisible();

      // Axe audit
      const accessibilityResults = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(accessibilityResults.violations).toEqual([]);
    });
  });

  test.describe("Legal Pages (/privacy and /terms)", () => {
    test("renders /privacy with single h1 and passes axe audit", async ({
      page,
    }) => {
      await page.goto("/privacy");
      await page.waitForLoadState("networkidle");

      const h1 = page.getByRole("heading", { level: 1 });
      await expect(h1).toHaveCount(1);
      await expect(h1).toHaveText("Privacy Policy");

      const accessibilityResults = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(accessibilityResults.violations).toEqual([]);
    });

    test("renders /terms with single h1 and passes axe audit", async ({
      page,
    }) => {
      await page.goto("/terms");
      await page.waitForLoadState("networkidle");

      const h1 = page.getByRole("heading", { level: 1 });
      await expect(h1).toHaveCount(1);
      await expect(h1).toHaveText("Terms of Service");

      const accessibilityResults = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(accessibilityResults.violations).toEqual([]);
    });
  });
});
