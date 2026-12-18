import { test, expect } from "@playwright/test";

test("localized project journey and public references", async ({
  page: home,
}) => {
  await home.goto("/en#work");
  const study = home.getByRole("link", { name: "Read case study" });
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
    await expect(page.locator("#work article h3")).toHaveText("OURTRIP");
    await expect(page.locator(".hero svg g")).toHaveAttribute(
      "transform",
      "translate(110 110) rotate(-20)",
    );
    const featured = page.locator("#work article");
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
      "Playwright Automation Framework",
      "REST Assured API Testing",
      "Performance Testing Lab",
      "AI-Powered Testing",
    ]);
    const boxes = await cards.evaluateAll((nodes) =>
      nodes.map((n) => n.getBoundingClientRect().toJSON()),
    );
    expect(boxes[0].top).toBe(boxes[1].top);
    expect(boxes[2].top).toBeGreaterThan(boxes[0].top);
    for (const [i, card] of (await cards.all()).entries()) {
      expect(Math.abs(boxes[i].width - boxes[i].height)).toBeLessThan(1);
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
