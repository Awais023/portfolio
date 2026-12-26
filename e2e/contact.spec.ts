import { test, expect } from "@playwright/test";

test("empty form shows validation errors", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Please enter your name")).toBeVisible();
  await expect(
    page.getByText("Please enter a valid email address"),
  ).toBeVisible();
});

test("valid submission shows the success message", async ({ page }) => {
  // Mock the API so the test never writes to your real database
  await page.route("**/api/contact", (route) =>
    route.fulfill({ json: { ok: true } }),
  );

  await page.goto("/contact");
  await page.getByLabel("Name").fill("Test Visitor");
  await page.getByLabel("Email").fill("visitor@example.com");
  await page.getByLabel("Subject").fill("Hello there");
  await page
    .getByLabel("Message")
    .fill("This is an automated test message for the form.");
  await page.getByRole("button", { name: "Send message" }).click();

  await expect(page.getByText("Message sent")).toBeVisible();
});

test("server error shows a friendly message", async ({ page }) => {
  await page.route("**/api/contact", (route) =>
    route.fulfill({ status: 500, json: { error: "fail" } }),
  );

  await page.goto("/contact");
  await page.getByLabel("Name").fill("Test Visitor");
  await page.getByLabel("Email").fill("visitor@example.com");
  await page.getByLabel("Subject").fill("Hello there");
  await page.getByLabel("Message").fill("Another automated test message.");
  await page.getByRole("button", { name: "Send message" }).click();

  await expect(page.getByText(/something went wrong/i)).toBeVisible();
});
