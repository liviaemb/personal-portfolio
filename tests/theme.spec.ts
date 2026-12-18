import { expect, test } from "@playwright/test";

const colors = { light: "rgb(245, 241, 232)", dark: "rgb(32, 32, 30)" };
const names = {
  en: ["Switch to dark mode", "Switch to light mode"],
  "pt-BR": ["Ativar modo escuro", "Ativar modo claro"],
  es: ["Activar modo oscuro", "Activar modo claro"],
  fr: ["Activer le mode sombre", "Activer le mode clair"],
} as const;

test("Light is the default even when the device requests Dark", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/en");
  await expect(page.locator("body")).toHaveCSS("background-color", colors.light);
  await expect(page.getByRole("button", { name: names.en[0] })).toHaveAttribute("aria-pressed", "false");
  expect(await page.evaluate(() => localStorage.getItem("theme"))).toBeNull();
});

for (const [locale, [enableDark, enableLight]] of Object.entries(names)) {
  test(`Light/Dark button toggles accessibly in ${locale}`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/" + locale);
    const darkButton = page.getByRole("button", { name: enableDark });
    await expect(darkButton).toHaveAttribute("aria-pressed", "false");
    await darkButton.focus();
    await expect(darkButton).toBeFocused();
    await darkButton.press("Enter");
    const lightButton = page.getByRole("button", { name: enableLight });
    await expect(lightButton).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("body")).toHaveCSS("background-color", colors.dark);
    expect(await page.evaluate(() => localStorage.getItem("theme"))).toBe("dark");
    await page.reload();
    await expect(page.getByRole("button", { name: enableLight })).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("body")).toHaveCSS("background-color", colors.dark);
    await page.getByRole("button", { name: enableLight }).click();
    await expect(page.locator("body")).toHaveCSS("background-color", colors.light);
    expect(await page.evaluate(() => localStorage.getItem("theme"))).toBe("light");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(errors).toEqual([]);
  });
}

test("Theme choice survives language and page navigation", async ({ page }) => {
  await page.goto("/en");
  await page.getByRole("button", { name: names.en[0] }).click();
  await page.locator("select[name=language]").selectOption("fr");
  await expect(page).toHaveURL(/\/fr$/);
  await expect(page.locator("body")).toHaveCSS("background-color", colors.dark);
  await page.goto("/fr/projects/ourtrip");
  await expect(page.locator("body")).toHaveCSS("background-color", colors.dark);
  await expect(page.getByRole("button", { name: names.fr[1] })).toHaveAttribute("aria-pressed", "true");
});

test("Saved Dark is applied before hydration", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.addInitScript(() => localStorage.setItem("theme", "dark"));
  await page.route("**/*.js", (route) => route.abort());
  await page.goto("/en");
  await expect(page.locator("body")).toHaveCSS("background-color", colors.dark);
});


for (const route of ["/en", "/en/projects/ourtrip", "/en/projects/ai-powered-testing"]) {
  test(`Language and theme controls stay grouped at the right on ${route}`, async ({ page }) => {
    await page.goto(route);
    const header = page.locator("header");
    const controls = header.locator(".header-preferences");
    const language = controls.locator('select[name="language"]');
    const theme = controls.locator(".theme-toggle");
    await expect(controls).toBeVisible();
    await expect(language).toBeVisible();
    await expect(theme).toBeVisible();
    const layout = await page.evaluate(() => {
      const header = document.querySelector("header")!.getBoundingClientRect();
      const group = document.querySelector(".header-preferences")!.getBoundingClientRect();
      const language = document.querySelector('.header-preferences select[name="language"]')!.getBoundingClientRect();
      const theme = document.querySelector(".header-preferences .theme-toggle")!.getBoundingClientRect();
      return { headerRight: header.right, groupRight: group.right, languageRight: language.right, themeLeft: theme.left, yDiff: Math.abs((language.top + language.height / 2) - (theme.top + theme.height / 2)) };
    });
    expect(layout.headerRight - layout.groupRight).toBeLessThan(3);
    expect(layout.languageRight).toBeLessThan(layout.themeLeft);
    expect(layout.yDiff).toBeLessThan(9);
  });
}
