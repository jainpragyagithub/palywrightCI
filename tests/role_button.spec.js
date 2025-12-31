import { test } from "@playwright/test";

test("Click button using role selector", async ({ page }) => {
  await page.goto("https://playwright.dev");

  await page.getByRole("button", { name: "Get started" }).click();
});
