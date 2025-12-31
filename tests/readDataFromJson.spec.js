const { test, expect } = require("@playwright/test");

const testdata = JSON.parse(JSON.stringify(require("../test_data.json")));

testdata.forEach((user) => {
  test(`Data driven login test | Login with user ${user.id} | Verify login feature`, async ({
    page,
  }) => {
    await page.goto("https://mail.rediff.com/cgi-bin/login.cgi");

    await page.locator("#login1").fill(user.username);
    await page.locator("#password").fill(user.password);

    await page.waitForTimeout(1000);

    // add assertions or further test steps here
  });
});
