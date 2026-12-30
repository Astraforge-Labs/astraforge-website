import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const pages = [
  "/",
  "/research/",
  "/projects/",
  "/publications/",
  "/about/",
  "/contribute/",
  "/updates/",
  "/privacy/",
  "/terms/",
  "/security/",
  "/ethics/",
  "/research/autonomous-systems/",
  "/research/machine-intelligence/",
  "/research/human-ai/",
  "/projects/convergence/",
  "/projects/astraforge-ai/",
  "/publications/research-agenda/",
];
test("all pages load, have titles, descriptions, canonicals and fit viewport", async ({
  page,
}) => {
  for (const path of pages) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("meta[name=description]")).toHaveAttribute(
      "content",
      /.+/,
    );
    await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
      "href",
      new RegExp(path.replaceAll("/", "\\/") + "$"),
    );
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(await page.evaluate(() => window.innerWidth));
  }
});
test("navigation and theme", async ({ page }, info) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Explore our research" }).click();
  await expect(page).toHaveURL(/research/);
  await page.getByRole("button", { name: "Switch color theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  if (info.project.name === "mobile") {
    await page.locator("summary").click();
    await page
      .getByRole("navigation", { name: "Mobile navigation" })
      .getByText("Projects")
      .click();
  } else {
    await page
      .getByRole("navigation", { name: "Main navigation" })
      .getByText("Projects")
      .click();
  }
  await expect(page).toHaveURL(/projects/);
});
test("accessibility on primary routes", async ({ page }) => {
  for (const path of [
    "/",
    "/research/",
    "/projects/",
    "/publications/",
    "/projects/convergence/",
  ]) {
    await page.goto(path);
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(result.violations).toEqual([]);
  }
});
test("internal links and feeds", async ({ page, request }) => {
  const links = new Set<string>();
  for (const path of pages) {
    await page.goto(path);
    for (const href of await page
      .locator('a[href^="/"]')
      .evaluateAll((a) => a.map((x) => x.getAttribute("href")!)))
      links.add(href);
  }
  for (const href of links) {
    expect((await request.get(href)).status(), href).toBe(200);
  }
  for (const href of [
    "/rss.xml",
    "/robots.txt",
    "/sitemap-index.xml",
    "/assets/emblem.webp",
    "/assets/galactic.webp",
  ])
    expect((await request.get(href)).status(), href).toBe(200);
});
