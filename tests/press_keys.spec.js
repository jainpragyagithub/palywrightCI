import { test, expect } from "@playwright/test";
test("Press Enter key", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");

  await page.getByPlaceholder("Username").fill("standard_user");
  await page.keyboard.press("Tab");
  await page.getByPlaceholder("Password").fill("secret_sauce");
  await page.keyboard.press("Enter");
});
