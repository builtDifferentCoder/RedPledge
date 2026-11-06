import * as fs from "node:fs";
import * as path from "node:path";

import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { homeContent } from "../content/home";

test.describe("Homepage End-to-End Suite", () => {
  test("both hero CTAs navigate and anchor correctly", async ({ page }) => {
    await page.goto("/");

    // Primary CTA: Book a free 15-minute workflow review -> /book-a-call
    const primaryCta = page.locator("section").first().getByRole("link", {
      name: homeContent.hero.primaryCta.label,
      exact: true,
    });
    await expect(primaryCta).toBeVisible();
    await primaryCta.click();
    await expect(page).toHaveURL(new RegExp(homeContent.hero.primaryCta.href));
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    // Back to home
    await page.goto("/");

    // Secondary CTA: See how it works -> #how-it-works
    const secondaryCta = page.locator("section").first().getByRole("link", {
      name: homeContent.hero.secondaryCta.label,
      exact: true,
    });
    await expect(secondaryCta).toBeVisible();
    await secondaryCta.click();
    await expect(page).toHaveURL(
      new RegExp(homeContent.hero.secondaryCta.href)
    );
    await expect(page.locator("#how-it-works")).toBeVisible();
  });

  test("FAQ accordion items expand and collapse", async ({ page }) => {
    await page.goto("/");

    const firstFaq = homeContent.faqs[0];
    const faqTrigger = page.getByRole("button", { name: firstFaq.question });
    await expect(faqTrigger).toBeVisible();

    // Initially collapsed
    await expect(faqTrigger).toHaveAttribute("aria-expanded", "false");

    // Click to expand
    await faqTrigger.click();
    await expect(faqTrigger).toHaveAttribute("aria-expanded", "true");
    const faqAnswer = page.getByText(firstFaq.answer);
    await expect(faqAnswer).toBeVisible();

    // Click to collapse
    await faqTrigger.click();
    await expect(faqTrigger).toHaveAttribute("aria-expanded", "false");
  });

  const viewports = [
    { name: "360px (mobile)", width: 360, height: 800, file: "home-360.png" },
    {
      name: "375px (iPhone/standard mobile)",
      width: 375,
      height: 812,
      file: "home-375.png",
    },
    { name: "768px (tablet)", width: 768, height: 1024, file: "home-768.png" },
    {
      name: "1280px (desktop)",
      width: 1280,
      height: 900,
      file: "home-1280.png",
    },
  ];

  for (const vp of viewports) {
    test(`no horizontal overflow at ${vp.name} and captures screenshot`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/");
      await page.waitForLoadState("networkidle");

      // Check horizontal overflow
      const hasOverflow = await page.evaluate(() => {
        return (
          document.documentElement.scrollWidth > window.innerWidth ||
          document.body.scrollWidth > window.innerWidth
        );
      });
      expect(hasOverflow).toBe(false);

      // Save screenshot to /tmp/shots and ./tmp/shots
      const shotDirs = [
        path.resolve(process.cwd(), "tmp/shots"),
        "C:\\tmp\\shots",
      ];

      for (const dir of shotDirs) {
        try {
          fs.mkdirSync(dir, { recursive: true });
          const shotPath = path.join(dir, vp.file);
          await page.screenshot({ path: shotPath, fullPage: true });
        } catch {
          // Ignore directory access error on restricted environments
        }
      }
    });
  }

  test("axe reports zero accessibility violations on /", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});
