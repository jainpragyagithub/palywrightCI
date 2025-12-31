// BeforeAfterEach.spec.js
const { test, expect } = require("@playwright/test");
const path = require("path");

let page;

test.beforeEach(async ({ browser }) => {
  page = await browser.newPage();

  await page.goto("https://mail.rediff.com/cgi-bin/login.cgi");
  await page.locator("#login1").fill("satishgangwani19");
  await page.locator("#password").fill("Sati1234$");
  await page.locator('[class="signin-btn"]').click();

  //below wait if  for going and manully entering captcha
  await page.waitForTimeout(5000);
  console.log("Successfully Logged In");
});

test.afterEach(async () => {
  await page.locator('//div[text()="SG"]').click();
  await page.locator('//div[text()=" Sign Out"]').click();

  console.log("Successfully Logged out");
});

test("Test Inbox feature", async ({ page }) => {
  console.log("Perform testing of Inbox feature");
});

test("Test send mail feature", async ({ page }) => {
  console.log("Perform testing of send mail feature");
});
