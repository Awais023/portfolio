import { test, expect } from "@playwright/test";

const pages = [
  { path: "/about", heading: /about/i },
  { path: "/experience", heading: /experience/i },
  { path: "/skills", heading: /skills/i },
  { path: "/projects", heading: /projects/i },
  { path: "/journey", heading: /journey/i },
  { path: "/contact", heading: /touch/i },
];

test("homepage renders hero and main sections", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(
    page.getByRole("link", { name: /view projects/i }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: /technical skills/i }),
  ).toBeVisible();
});

for (const { path, heading } of pages) {
  test(`${path} loads with a heading`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(
      page.getByRole("heading", { level: 1, name: heading }),
    ).toBeVisible();
  });
}

test("unknown page shows the 404", async ({ page }) => {
  const response = await page.goto("/this-page-does-not-exist");
  expect(response?.status()).toBe(404);
});

test("navbar link highlights the current page", async ({ page, isMobile }) => {
  test.skip(!!isMobile, "Desktop nav only");
  await page.goto("/projects");
  const link = page
    .getByRole("navigation", { name: "Main" })
    .getByRole("link", { name: "Projects" });
  await expect(link).toHaveAttribute("aria-current", "page");
});

test("mobile menu opens and navigates", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Mobile only");
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page
    .getByRole("navigation", { name: "Mobile" })
    .getByRole("link", { name: "About" })
    .click();
  await expect(page).toHaveURL(/\/about$/);
});
