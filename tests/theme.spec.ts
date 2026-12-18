import { expect, test } from "@playwright/test";

const colors = { light: "rgb(245, 241, 232)", dark: "rgb(32, 32, 30)" };

for (const mode of ["dark", "light"] as const) {
  const os = mode === "light" ? "dark" : "light";
  test(`Feature: ${mode} preference overrides System across pages and locales`, async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error" || /hydrat/i.test(message.text()))
        errors.push(message.text());
    });
    const theme = page.getByRole("combobox", { name: "Theme" });
    const language = page.getByRole("combobox", { name: "Language" });
    const checkLayout = async () => {
      await expect(page.locator("body")).toHaveCSS(
        "background-color",
        colors[mode],
      );
      await page.evaluate(() => document.fonts.ready.then(() => true));
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      const brand = await page.locator(".brand").first().boundingBox();
      const control = await page.locator("header select").last().boundingBox();
      expect(control!.y).toBeLessThan(brand!.y + brand!.height);
    };
    await test.step("Given System tracks changes to the device preference", async () => {
      await page.emulateMedia({ colorScheme: mode });
      await page.goto("/en");
      await expect(theme).toHaveValue("system");
      await expect(page.locator("body")).toHaveCSS(
        "background-color",
        colors[mode],
      );
      await page.emulateMedia({ colorScheme: os });
      await expect(page.locator("body")).toHaveCSS(
        "background-color",
        colors[os],
      );
    });
    await test.step("When I choose a theme with the keyboard", async () => {
      await language.focus();
      await page.keyboard.press("Tab");
      await expect(theme).toBeFocused();
      await theme.press(mode === "dark" ? "End" : "ArrowDown");
      await expect(theme).toHaveValue(mode);
      await checkLayout();
    });
    await test.step("Then refresh and project navigation preserve it", async () => {
      await page.reload();
      await expect(theme).toHaveValue(mode);
      await checkLayout();
      await page.goto("/en/projects/ourtrip");
      await expect(theme).toHaveValue(mode);
      await checkLayout();
    });
    await test.step("And switching languages keeps it until I return to System", async () => {
      await language.selectOption("fr");
      await expect(page).toHaveURL(/fr\/projects\/ourtrip$/);
      const french = page.getByRole("combobox", { name: "Thème" });
      await expect(french).toHaveValue(mode);
      await checkLayout();
      await french.selectOption("system");
      await expect(page.locator("body")).toHaveCSS(
        "background-color",
        colors[os],
      );
      expect(
        await page.evaluate(() => localStorage.getItem("theme")),
      ).toBeNull();
      expect(errors).toEqual([]);
    });
  });
}

test("saved Dark is applied before hydration", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.addInitScript(() => localStorage.setItem("theme", "dark"));
  await page.route("**/*.js", (route) => route.abort());
  await page.goto("/en");
  await expect(page.locator("body")).toHaveCSS("background-color", colors.dark);
});
