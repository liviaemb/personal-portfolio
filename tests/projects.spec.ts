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
    await page.getByRole("combobox").selectOption(locale);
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
