import { expect, test } from "@playwright/test";

import { siteConfig } from "../content/site";

test.describe("Site Navigation", () => {
  test("home page renders successfully with branded hero", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/RedPledge/i);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  for (const item of siteConfig.nav) {
    test(`navigates to ${item.label} (${item.href}) and reaches a real page`, async ({
      page,
      isMobile,
    }) => {
      await page.goto("/");

      if (isMobile) {
        // In mobile view, open the drawer first
        const openBtn = page.getByRole("button", { name: /open menu/i });
        await openBtn.click();
        const dialog = page.getByRole("dialog");
        await expect(dialog).toBeVisible();

        const link = dialog.getByRole("link", {
          name: new RegExp(item.label, "i"),
        });
        await link.click();
      } else {
        const link = page
          .getByRole("navigation", { name: /main navigation/i })
          .getByRole("link", { name: new RegExp(item.label, "i") });
        await link.click();
      }

      await expect(page).toHaveURL(new RegExp(item.href));
      const heading = page.getByRole("heading", { level: 1 });
      await expect(heading).toBeVisible();
    });
  }

  test("CTA buttons reach their respective pages", async ({
    page,
    isMobile,
  }) => {
    await page.goto("/");

    if (isMobile) {
      const openBtn = page.getByRole("button", { name: /open menu/i });
      await openBtn.click();
      const dialog = page.getByRole("dialog");
      await expect(dialog).toBeVisible();

      const ctaLink = dialog.getByRole("link", {
        name: siteConfig.cta.primary.label,
        exact: true,
      });
      await ctaLink.click();
    } else {
      const ctaLink = page
        .locator("header")
        .getByRole("link", { name: siteConfig.cta.primary.label, exact: true });
      await ctaLink.click();
    }

    await expect(page).toHaveURL(new RegExp(siteConfig.cta.primary.href));
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });
});
