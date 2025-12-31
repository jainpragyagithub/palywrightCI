// dataDrivenTesting.spec.js
const { test, expect } = require("@playwright/test");
const path = require("path");

const testdata = JSON.parse(JSON.stringify(require("../testDataQV.json")));

test("ReadDataFromJSON", async ({ page }) => {
  await page.goto("https://mail.rediff.com/cgi-bin/login.cgi");

  await page.locator("#login1").fill(testdata.username);
  await page.locator("#password").fill(testdata.password);

  await page.waitForTimeout(3000);
});
