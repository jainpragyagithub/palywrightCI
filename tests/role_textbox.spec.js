import { test } from "@playwright/test";

test("Fill search textbox using role selector", async ({ page }) => {
  await page.goto("https://playwright.dev");

  // Step 1: Click the Search button
  await page.getByRole("button", { name: "Search" }).click();

  // Step 2: Now the textbox is visible → fill it
  await page.getByRole("textbox").fill("Playwright");
});
