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
  "/publications/research-agenda/",
  "/publications/convergence-1-0-release-candidate/",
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
test("navigation", async ({ page }, info) => {
  await page.goto("/");
  await page.getByRole("link", { name: "See what we are building" }).click();
  await expect(page).toHaveURL(/projects\/convergence/);
  if (info.project.name === "mobile") {
    await page.locator("summary").click();
    await page
      .getByRole("navigation", { name: "Mobile navigation" })
      .getByText("Research")
      .click();
  } else {
    await page
      .getByRole("navigation", { name: "Main navigation" })
      .getByText("Research")
      .click();
  }
  await expect(page).toHaveURL(/research/);
});
test("nothing lies on top of a link or button", async ({ page }) => {
  for (const path of ["/", "/projects/", "/projects/convergence/", "/about/"]) {
    await page.goto(path);
    await page.waitForTimeout(2600); // the entrance has ended
    const covered = await page.evaluate(async () => {
      const bad: string[] = [];
      for (let y = 0; y < document.body.scrollHeight; y += innerHeight / 2) {
        scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 40));
        const bar = document.querySelector(".bar")!.getBoundingClientRect();
        for (const e of document.querySelectorAll<HTMLElement>(
          "main a, main button",
        )) {
          const r = e.getBoundingClientRect();
          const x = r.x + r.width / 2;
          const m = r.y + r.height / 2;
          if (m < Math.max(bar.bottom, 0) + 8 || m > innerHeight - 8) continue;
          if (x < 0 || x > innerWidth) continue;
          if (!e.checkVisibility({ opacityProperty: true })) continue;
          const top = document.elementFromPoint(x, m);
          // a scene that slides over the one before it is meant to cover it
          const own = e.closest("section, .rows");
          if (top && own?.contains(top) && !e.contains(top) && top !== e)
            bad.push(e.textContent!.trim());
          if (top?.closest(".aurora, .lay, .gd"))
            bad.push(e.textContent!.trim());
        }
      }
      return [...new Set(bad)];
    });
    expect(covered, path).toEqual([]);
  }
});
test("the star and the plates follow the scroll", async ({ page }) => {
  await page.goto("/");
  const place = (what: string) =>
    page
      .locator(what)
      .first()
      .evaluate((e) => getComputedStyle(e).transform);
  await page.waitForTimeout(300);
  const star = await place(".gd > div");
  const emblem = await place(".em");
  await page.evaluate(() => scrollTo(0, innerHeight * 0.6));
  await expect.poll(() => place(".em")).not.toBe(emblem);
  await page.evaluate(() => scrollTo(0, innerHeight * 7.5));
  await expect.poll(() => place(".gd > div")).not.toBe(star);
});
test("saying yes clears the morning, and undo brings it back", async ({
  page,
}) => {
  await page.goto("/");
  const day = page.locator("[data-day]");
  await expect(day).toContainText("does not rearrange it like this yet");
  await expect(day.locator("[data-free]")).toHaveText("45 min");
  await day.getByRole("button", { name: "Yes, do it" }).click();
  await expect(day.locator("[data-free]")).toHaveText("2 h 45 min");
  await day.getByRole("button", { name: "Undo" }).click();
  await expect(day.locator("[data-free]")).toHaveText("45 min");
});
test("the approval card answers", async ({ page }) => {
  await page.goto("/");
  const card = page.locator("#card");
  await card.getByRole("button", { name: "Approve" }).click();
  await expect(card.getByRole("status")).toHaveText("Approved. It runs once.");
  await card.getByRole("button", { name: "Show again" }).click();
  await card.getByRole("button", { name: "Reject" }).click();
  await expect(card.getByRole("status")).toContainText("Nothing was changed");
});
test("everything can be read with movement switched off", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  expect(
    await page.evaluate(
      () =>
        document.getAnimations().filter((a) => a.playState === "running")
          .length,
    ),
  ).toBe(0);
  for (const heading of await page.locator("h1, h2").all())
    await expect(heading).toHaveCSS("opacity", "1");
});
test("accessibility on primary routes", async ({ page }) => {
  for (const path of [
    "/",
    "/research/",
    "/projects/",
    "/publications/",
    "/projects/convergence/",
    "/about/",
    "/contribute/",
    "/research/human-ai/",
  ]) {
    // measured at rest: half way through a fade no contrast is right
    await page.emulateMedia({ reducedMotion: "reduce" });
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
    "/assets/share.jpg",
    "/fonts/mona-sans.woff2",
  ])
    expect((await request.get(href)).status(), href).toBe(200);
});

test("a project that is not public any more is not linked anywhere", async ({
  page,
}) => {
  for (const path of pages) {
    await page.goto(path);
    await expect(
      page.locator("a[href*='AstraForgeAI'],a[href*='astraforge-ai']"),
    ).toHaveCount(0);
  }
});
