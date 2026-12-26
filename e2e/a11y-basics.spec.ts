import { test, expect } from "@playwright/test";

test("skip link is the first focusable element", async ({ page, isMobile }) => {
  test.skip(!!isMobile, "Keyboard test");
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
});

test("every image has alt text", async ({ page }) => {
  await page.goto("/");
  const missing = await page.locator("img:not([alt])").count();
  expect(missing).toBe(0);
});
