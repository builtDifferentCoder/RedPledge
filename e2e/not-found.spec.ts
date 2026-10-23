import { expect, test } from "@playwright/test";

test.describe("404 Not Found Page", () => {
  test("renders custom 404 page with 404 HTTP status for unknown routes", async ({
    page,
  }) => {
    const response = await page.goto("/unknown-nonexistent-route-xyz-404");
    expect(response?.status()).toBe(404);

    const heading = page.getByRole("heading", { name: /page not found/i });
    await expect(heading).toBeVisible();

    const homeLink = page.getByRole("link", { name: /back to homepage/i });
    await expect(homeLink).toBeVisible();

    await homeLink.click();
    await expect(page).toHaveURL(/\/$/);
  });
});
