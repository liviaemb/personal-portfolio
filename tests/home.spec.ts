import { test, expect } from "@playwright/test";
test("English default, keyboard skip link and section navigation", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/en$/);
  await page.keyboard.press("Tab");
  await expect(page.getByText("Skip to content")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  for (const section of ["about", "work", "experience", "contact"]) {
    await page.locator(`nav a[href="#${section}"]`).click();
    await expect(page.locator("#" + section)).toBeInViewport();
  }
  await page.locator("footer a").last().click();
  await expect(page.locator("h1")).toBeInViewport();
});
test("switches languages without horizontal overflow", async ({ page }) => {
  await page.goto("/en");
  await expect(page.locator("select option")).toHaveText([
    "English",
    "Português (Brasil)",
    "Español",
    "Français",
  ]);
  for (const [locale, about] of Object.entries({
    "pt-BR": "Sobre",
    es: "Sobre mí",
    fr: "À propos",
    en: "About",
  })) {
    await page.getByRole("combobox").selectOption(locale);
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    await expect(page.locator("nav a").first()).toHaveText(about);
    await expect(page.locator("#cert li")).toHaveCount(6);
    await expect(page.locator("#contact a")).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/liviaemb/",
    );
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
});
