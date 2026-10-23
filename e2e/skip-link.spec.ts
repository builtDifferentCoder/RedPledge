import { expect, test } from "@playwright/test";

test.describe("Accessibility Skip Link", () => {
  test("is focusable via keyboard and moves focus to main content", async ({
    page,
  }) => {
    await page.goto("/");

    // Press Tab from page start to reach the skip link
    await page.keyboard.press("Tab");

    const skipLink = page.getByRole("link", { name: /skip to main content/i });
    await expect(skipLink).toBeFocused();
    await expect(skipLink).toBeVisible();

    // Activate skip link
    await page.keyboard.press("Enter");

    // The main element should receive focus and URL should update with hash
    await expect(page).toHaveURL(/#main-content$/);
    const main = page.locator("#main-content");
    await expect(main).toBeFocused();
  });
});
