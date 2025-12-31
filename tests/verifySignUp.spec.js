const { test } = require("@playwright/test");
const { SignUpPage } = require("../objectRepository/SignUpPage");

test("Register new user on Rediff", async ({ page }) => {
  const signUpPageObj = new SignUpPage(page);

  await signUpPageObj.launchApplication(
    "https://register.rediff.com/register/register.php?FormName=user_details"
  );

  await signUpPageObj.enterFullName("Satish Gangwani");
  await page.waitForTimeout(1000);
  await signUpPageObj.enterRediffID("satish128943812@rediff.com");
  await page.waitForTimeout(1000);
  await signUpPageObj.enterPassword("sdfjS213#$");
  await page.waitForTimeout(1000);
  await signUpPageObj.enterReTypePassword("sdfjS213#$");
  await page.waitForTimeout(1000);

  await signUpPageObj.selectDay("19");
  await page.waitForTimeout(1000);
  await signUpPageObj.selectMonth("FEB");
  await page.waitForTimeout(1000);
  await signUpPageObj.selectYear("1995");
  await page.waitForTimeout(1000);

  await signUpPageObj.selectFemaleRadioButton();
  await page.waitForTimeout(1000);
  await signUpPageObj.selectCountry("Belgium");
  await page.waitForTimeout(1000);
  await signUpPageObj.enterRecoveryEmail("saishgangwani19@rediffmail.com");
  await page.waitForTimeout(1000);
  await signUpPageObj.enterMbNo("8149805708");

  await page.waitForTimeout(3000);
});
