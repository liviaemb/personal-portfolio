import { test, expect } from "@playwright/test";

test("localized project journey and public references", async ({ page }) => {
  await page.goto("/en#work");
  await page.getByRole("link", { name: "Read case study" }).click();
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
