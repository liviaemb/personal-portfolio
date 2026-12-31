import AxeBuilder from "@axe-core/playwright";
import { test, expect } from "./fixtures";

for (const locale of ["en", "pt-BR", "es", "fr"]) {
  for (const theme of ["light", "dark"]) {
    test(`Accessibility in ${locale} (${theme})`, async ({ page }, info) => {
      await page.addInitScript(
        (value) => localStorage.setItem("theme", value),
        theme,
      );
      for (const path of [
        "",
        "/projects/ourtrip",
        "/projects/playwright-automation-framework",
        "/projects/rest-assured-api-testing",
        "/projects/performance-testing-lab",
        "/projects/ai-powered-testing",
      ]) {
        const route = "/" + locale + path;
        await test.step(route, async () => {
          await page.goto(route);
          await expect(page.locator("html")).toHaveAttribute(
            "data-theme",
            theme,
          );
          await expect(page.locator("h1")).toHaveCount(1);
          await expect(page.locator("html")).toHaveCSS(
            "scroll-behavior",
            "auto",
          );
          if (!path) {
            const summary = page.locator("summary").first();
            await summary.focus();
            await summary.press("Enter");
            await expect(page.locator("details[open]")).toHaveCount(1);
            if (info.project.name === "mobile") {
              const menu = page.locator(".menu-toggle");
              await menu.press("Enter");
              await page.keyboard.press("Tab");
              await expect(page.locator("nav a").first()).toBeFocused();
              await page.keyboard.press("Escape");
              await expect(menu).toBeFocused();
            }
          }
          const { violations } = await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
            .analyze();
          expect
            .soft(
              violations.map(({ id, nodes }) => ({
                id,
                nodes: nodes.map(({ target, failureSummary }) => ({
                  target,
                  failureSummary,
                })),
              })),
              route,
            )
            .toEqual([]);
        });
      }
    });
  }
}
