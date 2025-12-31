const { test, expect } = require("@playwright/test");

// test("Taking Screenshot of login page", async ({ page }) => {
//   await page.goto("https://mail.rediff.com/cgi-bin/login.cgi");
//   await page.waitForTimeout(5000);
//   //wait page.screenshot({ path: "tests/screenshot/LoginPage.png" });
//   //to ovoid overwriting the same image we can use date function in path
//   await page.screenshot({
//     path: "tests/screenshot/" + Date.now() + "LoginPage.png",
//   });
// });
// //full page screenshot
// test("Taking full Screenshot of login page", async ({ page }) => {
//   await page.goto("https://mail.rediff.com/cgi-bin/login.cgi");
//   await page.waitForTimeout(5000);
//   //wait page.screenshot({ path: "tests/screenshot/LoginPage.png" });
//   //to ovoid overwriting the same image we can use date function in path
//   await page.screenshot({
//     path: "tests/screenshot/" + Date.now() + "LoginPagefull.png",
//     fullPage: true,
//   });
// });

//screenshot of particular part of the page
test("Taking particular part Screenshot of login page", async ({ page }) => {
  await page.goto("https://mail.rediff.com/cgi-bin/login.cgi");
  await page.waitForTimeout(5000);
  //wait page.screenshot({ path: "tests/screenshot/LoginPage.png" });
  //to ovoid overwriting the same image we can use date function in path
  await page.locator('[class="signin-container"]').screenshot({
    path: "tests/screenshot/" + Date.now() + "LoginPagepart.png",
    fullPage: true,
  });
});
