import { test, expect } from "@playwright/test";
test("Verify paragraph text", async ({ page }) => {
  await page.goto("https://example.com");

  await expect(
    page.locator("p", { hasText: "This domain is for use" })
  ).toHaveText(
    "This domain is for use in illustrative examples in documents. You may use this domain in literature without prior coordination or asking for permission."
  );
});
