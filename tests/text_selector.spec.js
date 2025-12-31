import { test, expect } from "@playwright/test";

test("Using text selectors in Playwright", async ({ page }) => {
  // Step 1: Navigate to a sample site
  await page.goto("https://playwright.dev");

  // Step 2: Click an element using full text
  await page.getByText("Get started").click();

  // Step 3: Expect the URL to change
  await expect(page).toHaveURL(/.*intro/);
});
