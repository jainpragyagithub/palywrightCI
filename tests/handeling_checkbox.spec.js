const { test, expect } = require("@playwright/test");
test("Home Page", async ({ page }) => {
  await page.goto("https://mail.rediff.com/cgi-bin/login.cgi");
  await expect(page.locator("#remember")).toBeVisible();
  await expect(page.locator("#remember")).toBeEnabled();
  await expect(page.locator("#remember")).toBeEditable();
  let isChecked = await page.locator("#remember").isChecked();
  console.log(isChecked);
  await page.locator("#remember").uncheck();
  isChecked = await page.locator("#remember").isChecked();
  console.log(isChecked);
  await page.waitForTimeout(3000);
  await page.locator("#remember").click();
  await page.waitForTimeout(3000);
});
