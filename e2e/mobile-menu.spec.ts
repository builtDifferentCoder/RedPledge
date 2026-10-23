import { expect, test } from "@playwright/test";

test.describe("Accessible Mobile Menu", () => {
  test.beforeEach(async ({ page }) => {
    // Ensure viewport is mobile size so the mobile menu trigger is active
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
  });

  test("opens, closes with Escape, and returns focus to its trigger", async ({
    page,
  }) => {
    const trigger = page.getByRole("button", { name: /open menu/i });
    await expect(trigger).toBeVisible();

    // Open menu
    await trigger.click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();

    // Verify dialog content is loaded
    await expect(dialog.getByRole("link", { name: /services/i })).toBeVisible();

    // Press Escape to close
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();

    // Focus must return to the trigger button
    await expect(trigger).toBeFocused();
  });

  test("closes via close button and restores focus to trigger", async ({
    page,
  }) => {
    const trigger = page.getByRole("button", { name: /open menu/i });
    await expect(trigger).toBeVisible();

    // Open menu
    await trigger.click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();

    // Click close button inside dialog
    const closeBtn = dialog.getByRole("button", { name: /close menu/i });
    await expect(closeBtn).toBeVisible();
    await closeBtn.click();

    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
  });

  test("traps focus within the dialog when open", async ({ page }) => {
    const trigger = page.getByRole("button", { name: /open menu/i });
    await trigger.click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();

    // Tab multiple times to verify focus stays inside dialog
    for (let i = 0; i < 8; i++) {
      await page.keyboard.press("Tab");
      const isInside = await page.evaluate(() => {
        const active = document.activeElement;
        const dialogEl = document.querySelector('[role="dialog"]');
        return dialogEl?.contains(active) ?? false;
      });
      expect(isInside).toBe(true);
    }
  });
});
