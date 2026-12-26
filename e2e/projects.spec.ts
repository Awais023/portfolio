import { test, expect } from "@playwright/test";

test("search narrows the project list", async ({ page }) => {
  await page.goto("/projects");
  const status = page.getByText(/showing \d+ of \d+ projects/i);
  await expect(status).toBeVisible();

  await page.getByLabel("Search projects").fill("zzzz-no-match");
  await expect(page.getByText("No projects match your filters.")).toBeVisible();

  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(page.getByText("No projects match your filters.")).toBeHidden();
});

test("category filter marks the active pill", async ({ page }) => {
  await page.goto("/projects");
  const pill = page
    .getByRole("group", { name: "Filter by category" })
    .getByRole("button", { name: "Test Automation" });
  await pill.click();
  await expect(pill).toHaveAttribute("aria-pressed", "true");
});

test("project card opens its detail page", async ({ page }) => {
  await page.goto("/projects");
  await page.locator('a[href^="/projects/"]').first().click();
  await expect(page).toHaveURL(/\/projects\/.+/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByRole("link", { name: /all projects/i })).toBeVisible();
});
