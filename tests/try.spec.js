const { test, expect } = require("@playwright/test");
test("Signup failure with existing email", async ({ page }) => {
  await page.goto("https://example.com/signup");
  await page.fill("#email", "existinguser@example.com");
  await page.fill("#username", "newUser");
  await page.fill("#password", "newPassword123");
  await page.click('button[type="submit"]');
  const errorMessage = await page.locator(".error-message").textContent();
  expect(errorMessage).toBe("Email already in use.");
});
