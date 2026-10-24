import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { getAllServices } from "../content/services";

test.describe("Services Pages End-to-End Suite", () => {
  const services = getAllServices();

  test.describe("Services Overview Page (/services)", () => {
    test("has exactly one h1, valid title, and working CTA", async ({
      page,
    }) => {
      await page.goto("/services");
      await page.waitForLoadState("networkidle");

      // Verify single H1
      const h1 = page.getByRole("heading", { level: 1 });
      await expect(h1).toHaveCount(1);
      await expect(h1).toHaveText("Our Engineering Services & Divisions");

      // Verify title
      await expect(page).toHaveTitle(/Services.*RedPledge/i);

      // Verify 5 service cards exist and link to their detail pages
      for (const service of services) {
        const serviceHeading = page.getByRole("heading", {
          level: 3,
          name: service.title,
        });
        await expect(serviceHeading).toBeVisible();

        const cardLink = page.getByRole("link", {
          name: new RegExp(`Explore Division Spec for ${service.title}`, "i"),
        });
        await expect(cardLink).toHaveAttribute(
          "href",
          `/services/${service.slug}`
        );
      }

      // Verify working primary CTA on overview page
      const heroPrimaryCta = page
        .locator("main")
        .getByRole("link", { name: /start a project/i })
        .first();
      await expect(heroPrimaryCta).toBeVisible();
      await heroPrimaryCta.click();
      await expect(page).toHaveURL(/\/contact/);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    });

    test("passes automated axe accessibility scan on /services", async ({
      page,
    }) => {
      await page.goto("/services");
      await page.waitForLoadState("networkidle");

      const accessibilityScanResults = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();

      expect(accessibilityScanResults.violations).toEqual([]);
    });
  });

  test.describe("Five Service Detail Pages (/services/[slug])", () => {
    for (const service of services) {
      test(`verifies /services/${service.slug} has one h1, correct title, working CTA, and zero axe violations`, async ({
        page,
      }) => {
        const response = await page.goto(`/services/${service.slug}`);
        expect(response?.status()).toBe(200);
        await page.waitForLoadState("networkidle");

        // Exactly one H1 with service title
        const h1 = page.getByRole("heading", { level: 1 });
        await expect(h1).toHaveCount(1);
        await expect(h1).toHaveText(service.title);

        // Correct page title
        await expect(page).toHaveTitle(new RegExp(service.title, "i"));

        // Breadcrumb check
        const breadcrumb = page.getByRole("navigation", {
          name: "Breadcrumb",
        });
        await expect(breadcrumb).toBeVisible();
        await expect(
          breadcrumb.getByRole("link", { name: "Services" })
        ).toHaveAttribute("href", "/services");

        // Working CTA - click and navigate to /contact
        const heroPrimaryCta = page
          .locator("main")
          .getByRole("link", { name: /start a project/i })
          .first();
        await expect(heroPrimaryCta).toBeVisible();
        await heroPrimaryCta.click();
        await expect(page).toHaveURL(/\/contact/);
        await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

        // Navigate back to test the axe scan on service page
        await page.goto(`/services/${service.slug}`);
        await page.waitForLoadState("networkidle");

        // Axe accessibility scan
        const accessibilityScanResults = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
          .analyze();

        expect(accessibilityScanResults.violations).toEqual([]);
      });
    }
  });

  test.describe("Unknown Service Slug Handling", () => {
    test("returns 404 HTTP status code and renders custom 404 page for unknown service slug", async ({
      page,
    }) => {
      const response = await page.goto(
        "/services/completely-nonexistent-service-slug-404"
      );
      expect(response?.status()).toBe(404);

      const heading = page.getByRole("heading", { name: /page not found/i });
      await expect(heading).toBeVisible();

      const backLink = page.getByRole("link", { name: /back to homepage/i });
      await expect(backLink).toBeVisible();
    });
  });
});
