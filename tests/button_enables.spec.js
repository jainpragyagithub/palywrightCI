import { test, expect } from "@playwright/test";
test("Login page validations", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");

  const loginButton = page.getByRole("button", { name: "Login" });

  await expect(loginButton).toBeVisible();
  await expect(loginButton).toBeEnabled();
  await expect(page.getByText("Swag Labs")).toBeVisible();
});
