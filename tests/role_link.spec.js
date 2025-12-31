import { test } from "@playwright/test";

test("Click link using role selector", async ({ page }) => {
  await page.goto("https://example.com");

  await page.getByRole("link", { name: "Learn more" }).click();
});
