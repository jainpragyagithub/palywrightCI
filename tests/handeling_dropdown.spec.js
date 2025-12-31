const { test, expect } = require("@playwright/test");
//OR
//import { test, expect } from '@playwright/test';
test("Home Page", async ({ page }) => {
  await page.goto(
    "https://register.rediff.com/register/register.php?FormName=user_details"
  );
  //Different way for selecting the option from dropdown
  //await page. locator("#country").selectOption({label:'Australia'});
  // selecting element using label keyword. This is using visible text
  await page.locator("#country").selectOption("Australia"); //selecting element using using visible text
  //await page.locator("#country").selectOption({value:'12'}); //selecting element using 'value' attribute of the 'select' tag
  //await page.Iocator("#country").selectOption({index:2});
  //selecting element using index
  //await page.selectOption('#country','Australia') //Here also we are using visible text
});
