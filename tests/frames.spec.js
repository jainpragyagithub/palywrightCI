import { test, expect } from "@playwright/test";

test("Read text from iframe", async ({ page }) => {
  await page.goto(
    "https://www.w3schools.com/html/tryit.asp?filename=tryhtml_iframe"
  );

  // Switch to iframe using name attribute
  const iframe = page.frameLocator('iframe[name="iframeResult"]');

  // Locate heading inside iframe
  const heading = iframe.locator("h1");

  // Assertion
  await expect(heading).toHaveText("This page is displayed in an iframe");
});
