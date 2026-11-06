import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("Phase 8 Leads & Contact Flow End-to-End Suite", () => {
  test("submits valid contact inquiry, displays success announcement, and shifts focus", async ({
    page,
  }) => {
    await page.goto("/contact");
    await page.waitForLoadState("networkidle");

    // Single semantic h1
    const h1 = page.getByRole("heading", { level: 1 });
    await expect(h1).toHaveCount(1);
    await expect(h1).toHaveText(/Start a Project with Our Senior Squad/i);

    // Verify absence of budget inputs anywhere on page
    await expect(page.getByLabel(/budget/i)).toHaveCount(0);

    // Fill valid form fields
    await page
      .getByLabel("Your Name", { exact: false })
      .fill("Margaret Hamilton");
    await page
      .getByLabel("Work Email", { exact: false })
      .fill("margaret@mit.edu");
    await page
      .getByLabel("Company / Organization", { exact: false })
      .fill("MIT Instrumentation Lab");

    // Select practice areas
    const aiServiceBtn = page.getByRole("checkbox", {
      name: /ai & workflow automation/i,
    });
    await aiServiceBtn.click();
    await expect(aiServiceBtn).toHaveAttribute("aria-checked", "true");

    const customSoftwareBtn = page.getByRole("checkbox", {
      name: /custom software & apis/i,
    });
    await customSoftwareBtn.click();
    await expect(customSoftwareBtn).toHaveAttribute("aria-checked", "true");

    // Select timeline
    const timelineTrigger = page.locator("#timeline");
    await timelineTrigger.click();
    const timelineOption = page.getByRole("option", {
      name: /1 to 3 months/i,
    });
    await timelineOption.click();
    await expect(timelineTrigger).toContainText(/1 to 3 months/i);

    // Fill requirements message
    await page
      .getByLabel("Project Requirements", { exact: false })
      .fill(
        "We are engineering mission-critical telemetry flight software and require senior automated workflow validation."
      );

    // Submit inquiry and wait for API response
    const submitBtn = page.getByTestId("contact-submit-button");
    const [response] = await Promise.all([
      page.waitForResponse(
        (res) => res.url().includes("/api/contact") && res.status() === 200
      ),
      submitBtn.click(),
    ]);
    expect(response.ok()).toBe(true);

    // Verify success banner is displayed and focused
    const successBanner = page.getByTestId("contact-success-message");
    await expect(successBanner).toBeVisible({ timeout: 10_000 });
    await expect(successBanner).toHaveAttribute("role", "status");
    await expect(successBanner).toBeFocused();
    await expect(successBanner).toContainText(
      /Inquiry Dispatched Successfully!/i
    );
  });

  test("submits empty form, renders error messages, and ensures errors are announced to screen readers", async ({
    page,
  }) => {
    await page.goto("/contact");
    await page.waitForLoadState("networkidle");

    // Submit without filling required fields
    const submitBtn = page.getByTestId("contact-submit-button");
    await submitBtn.click();

    // Verify field validation errors with role="alert"
    const nameError = page.locator("#name-error");
    await expect(nameError).toBeVisible();
    await expect(nameError).toHaveAttribute("role", "alert");
    await expect(nameError).toContainText(
      /name must be at least 2 characters/i
    );

    const emailError = page.locator("#email-error");
    await expect(emailError).toBeVisible();
    await expect(emailError).toHaveAttribute("role", "alert");
    await expect(emailError).toContainText(/valid email address/i);

    const companyError = page.locator("#company-error");
    await expect(companyError).toBeVisible();
    await expect(companyError).toHaveAttribute("role", "alert");
    await expect(companyError).toContainText(
      /company name must be at least 2 characters/i
    );

    const servicesError = page.locator("#services-error");
    await expect(servicesError).toBeVisible();
    await expect(servicesError).toHaveAttribute("role", "alert");
    await expect(servicesError).toContainText(/select at least one service/i);

    const timelineError = page.locator("#timeline-error");
    await expect(timelineError).toBeVisible();
    await expect(timelineError).toHaveAttribute("role", "alert");
    await expect(timelineError).toContainText(/estimated project timeline/i);

    const messageError = page.locator("#message-error");
    await expect(messageError).toBeVisible();
    await expect(messageError).toHaveAttribute("role", "alert");
    await expect(messageError).toContainText(
      /message must be at least 10 characters/i
    );

    // Verify aria-invalid attributes on input elements
    await expect(page.locator("#name")).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("#email")).toHaveAttribute(
      "aria-invalid",
      "true"
    );
    await expect(page.locator("#company")).toHaveAttribute(
      "aria-invalid",
      "true"
    );
    await expect(page.locator("#timeline")).toHaveAttribute(
      "aria-invalid",
      "true"
    );
    await expect(page.locator("#message")).toHaveAttribute(
      "aria-invalid",
      "true"
    );
  });

  test("lazy-loads Cal.com booking interface after user interaction", async ({
    page,
  }) => {
    await page.goto("/contact");
    await page.waitForLoadState("networkidle");

    // Iframe is not rendered initially
    const iframe = page.getByTestId("cal-iframe");
    await expect(iframe).not.toBeVisible();

    // Click to activate interactive calendar
    const loadBtn = page.getByTestId("load-cal-embed-button");
    await expect(loadBtn).toBeVisible();
    await loadBtn.click();

    // Verify iframe is now rendered
    await expect(iframe).toBeVisible({ timeout: 5000 });
  });

  test("passes automated axe accessibility scan on /contact and /book-a-call", async ({
    page,
  }) => {
    // Audit /contact
    await page.goto("/contact");
    await page.waitForLoadState("networkidle");

    const contactAudit = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(contactAudit.violations).toEqual([]);

    // Audit /book-a-call (excluding third-party Cal.com embedded iframe)
    await page.goto("/book-a-call");
    await page.waitForLoadState("networkidle");

    const bookAudit = await new AxeBuilder({ page })
      .exclude("iframe")
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(bookAudit.violations).toEqual([]);
  });
});
