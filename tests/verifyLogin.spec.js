const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../objectRepository/LoginPage");

test("Verify login with valid credentials", async ({ page }) => {
  var loginPageObj = new LoginPage(page);

  await loginPageObj.navigateToApp();
  await page.waitForTimeout(3000);
  await loginPageObj.enterUsername();
  await page.waitForTimeout(1000);
  await loginPageObj.enterpassword();
  await page.waitForTimeout(1000);
  await loginPageObj.clickButton();
});
