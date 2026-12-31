import { test, expect } from "./fixtures";

test("localized project journey and public references", async ({
  page: home,
}) => {
  await home.goto("/en#work");
  const study = home.locator('a[href="/en/projects/ourtrip"]');
  for (const link of [
    study,
    ...(await home.locator('a[href^="https://"]').all()),
  ]) {
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  }
  const popup = home.waitForEvent("popup");
  await study.click();
  const page = await popup;
  await expect(home).toHaveURL("/en#work");

  const slug = "/projects/ourtrip";
  await expect(page.locator("h1")).toHaveText("OURTRIP");
  await expect(page.locator(".metrics dd")).toHaveText([
    "85",
    "170",
    "20",
    "3",
    "4",
  ]);
  const repo = "https://github.com/liviaemb/ourtrip-demo";
  for (const [locale, title] of Object.entries({
    "pt-BR": "Estudo de caso",
    es: "Caso de estudio",
    fr: "Étude de cas",
    en: "Case study",
  })) {
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.locator("select[name=language]").selectOption(locale);
    await expect(page).toHaveURL("/" + locale + slug);
    await expect(page).toHaveTitle("OURTRIP · " + title + " — LÍVIA MOURA");
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      new RegExp("/" + locale + slug + "$"),
    );
    for (const url of [
      "https://ourtrip-demo.pages.dev/",
      repo,
      repo + "/actions/runs/49920637533",
    ]) {
      await expect(page.locator('.hero a[href="' + url + '"]')).toBeVisible();
    }
    for (const link of await page.locator('a[href^="https://"]').all()) {
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
    await page.locator("footer").scrollIntoViewIfNeeded();
    await expect(page.locator("header")).toHaveCSS("position", "sticky");
    expect(
      await page
        .locator("header")
        .evaluate((el) => el.getBoundingClientRect().top),
    ).toBe(0);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
  await page.locator("footer a").first().click();
  await expect(page).toHaveURL("/en#work");
  await expect(page.locator("#work")).toBeInViewport();
});

for (const [locale, status] of Object.entries({
  en: "Under construction",
  "pt-BR": "Em construção",
  es: "En construcción",
  fr: "En construction",
})) {
  test("upcoming project grid in " + locale, async ({ page }) => {
    await page.goto("/" + locale + "#work");
    await expect(page.locator(".hero svg")).toBeVisible();
    await expect(page.locator(".hero button,.hero figcaption")).toHaveCount(0);
    await expect(page.locator("#work article h3")).toHaveText([
      "OURTRIP",
      "Playwright Automation Framework",
      "REST Assured API Testing",
      "Performance Testing Lab",
    ]);
    await expect(page.locator(".hero svg g")).toHaveAttribute(
      "transform",
      "translate(110 110) rotate(-20)",
    );
    const featured = page.locator("#work article").first();
    const layout = await featured.evaluate((card) => {
      const text = card.querySelector("p")!.getBoundingClientRect();
      const image = card.querySelector("img")!.getBoundingClientRect();
      return {
        height: card.getBoundingClientRect().height,
        horizontal: text.right <= image.left,
        stacked: image.top >= text.bottom,
      };
    });
    if (test.info().project.name === "desktop") {
      expect(layout.horizontal).toBe(true);
      expect(layout.height).toBeLessThan(630);
    } else expect(layout.stacked).toBe(true);
    const cards = page.locator(".upcoming a");
    await expect(cards.locator("h3")).toHaveText([
      "AI-Powered Testing",
    ]);
    const boxes = await cards.evaluateAll((nodes) =>
      nodes.map((n) => n.getBoundingClientRect().toJSON()),
    );
    for (const [i, card] of (await cards.all()).entries()) {
      expect(
        Math.abs(boxes[i].width - boxes[i].height),
      ).toBeLessThan(1);
      await expect(card.locator("small")).toHaveText(status);
      await expect(card).toHaveAttribute("target", "_blank");
      await expect(card).toHaveAttribute("rel", "noopener noreferrer");
      const popup = page.waitForEvent("popup");
      await card.click();
      const tab = await popup;
      await expect(tab.locator("html")).toHaveAttribute("lang", locale);
      await expect(tab.locator("h1")).toHaveText(
        await card.locator("h3").innerText(),
      );
      await expect(tab.locator("small")).toHaveText(status);
      await expect(tab.locator("main a")).toHaveAttribute(
        "href",
        "/" + locale + "#work",
      );
      await tab.close();
      await expect(page).toHaveURL("/" + locale + "#work");
    }
  });
}

for (const studyCase of [
  {
    title: "Performance Testing Lab",
    id: "performance-testing-lab",
    source: "/tree/b2db724f15ac15b19539f2b7d9cf4ca8639db33a",
    scenario: "/blob/b2db724f15ac15b19539f2b7d9cf4ca8639db33a/pizza.js",
    run: "/actions/runs/52978212312",
    images: 1,
  },
  {
    title: "Playwright Automation Framework",
    id: "playwright-automation-framework",
    scenario: "/blob/13253d2/tests/features/cart.feature",
    run: "/actions/runs/52523458668",
    images: 3,
  },
  {
    title: "REST Assured API Testing",
    id: "rest-assured-api-testing",
    scenario: "/blob/4184548/src/test/resources/features/collections.feature",
    run: "/actions/runs/52594447925",
    images: 2,
  },
]) {
  test(studyCase.title + " links to the scenario and verified run", async ({ page }) => {
    const repo = "https://github.com/liviaemb/" + studyCase.id;
    const slug = "/projects/" + studyCase.id;
    for (const locale of ["en", "pt-BR", "es", "fr"]) {
      await page.goto("/" + locale + "#work");
      const card = page
        .locator("#work article")
        .filter({ hasText: studyCase.title });
      const read = card.locator(".cta");
      await expect(read).toHaveAttribute("href", "/" + locale + slug);
      await expect(read).toHaveAttribute("rel", "noopener noreferrer");
      const [study] = await Promise.all([
        page.waitForEvent("popup"),
        read.click(),
      ]);
      await expect(study.locator("h1")).toHaveText(
        studyCase.title,
      );
      await expect(study.locator("main section")).toHaveCount(4);
      for (const path of [
        studyCase.source ?? "",
        studyCase.scenario,
        studyCase.run,
      ]) {
        await expect(
          study.locator('.hero a[href="' + repo + path + '"]'),
        ).toBeVisible();
      }
      const images = study.locator("main img");
      await expect(images).toHaveCount(studyCase.images);
      for (const image of await images.all()) {
        await image.scrollIntoViewIfNeeded();
        await expect(image).toHaveAttribute("alt", /.+/);
        await expect
          .poll(() =>
            image.evaluate((el) => (el as HTMLImageElement).naturalWidth),
          )
          .toBeGreaterThan(0);
      }
      expect(
        await study.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      await expect(study.locator("footer a").first()).toHaveAttribute(
        "href",
        "/" + locale + "#work",
      );
      await study.close();
    }
  });
}
