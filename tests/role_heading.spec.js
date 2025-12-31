import { test, expect } from "@playwright/test";

test("Verify heading using role selector", async ({ page }) => {
  await page.goto("https://example.com");

  const heading = page.getByRole("heading", { name: "Example Domain" });
  await expect(heading).toBeVisible();
});
