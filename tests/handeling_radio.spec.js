const { test, expect } = require("@playwright/test");
//OR
//import { test, expect } from '@playwright/test';
test("Home Page", async ({ page }) => {
  await page.goto(
    "https://register.rediff.com/register/register.php?FormName=user_details"
  );
  let isSelected = await page.locator('input[value="f"]').isChecked();
  console.log(isSelected); // true or false
  //OR
  //await expect(page.locator('input[value="f"]')).toBeVisible();
  await expect(page.locator('input[value="f"]')).toBeVisible();
  await expect(page.locator('input[value="f"]')).toBeEnabled();
  await page.locator('input[value="f"]').check();
  let radios = page.locator('input[type="radio"]');
  await expect(radios).toHaveCount(2);
  await page.waitForTimeout(3000);
});
