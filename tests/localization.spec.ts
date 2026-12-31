import { expect, test } from "./fixtures";
import { upcoming } from "../app/projects/upcoming";

const languages = {
  en: [
    "Language",
    "Skip to content",
    "Senior QA Engineer",
    "Case study",
    "Under construction",
    "Connect on LinkedIn",
  ],
  "pt-BR": [
    "Idioma",
    "Ir para o conteúdo",
    "Engenheira de QA Sênior",
    "Estudo de caso",
    "Em construção",
    "Conecte-se pelo LinkedIn",
  ],
  es: [
    "Idioma",
    "Ir al contenido",
    "Ingeniera sénior de QA",
    "Caso de estudio",
    "En construcción",
    "Conecta conmigo en LinkedIn",
  ],
  fr: [
    "Langue",
    "Aller au contenu",
    "Ingénieure QA senior",
    "Étude de cas",
    "En construction",
    "Contactez-moi sur LinkedIn",
  ],
};
const origin = new URL(process.env.SITE_URL || "https://liviamoura.com").origin;

for (const [
  locale,
  [label, skip, role, study, status, contact],
] of Object.entries(languages)) {
  test(
    "localized metadata and accessible controls in " + locale,
    async ({ page }) => {
      for (const path of [
        "",
        "/projects/ourtrip",
        "/projects/playwright-automation-framework",
        "/projects/rest-assured-api-testing",
        "/projects/performance-testing-lab",
        ...upcoming.map(({ slug }) => "/projects/" + slug),
      ]) {
        await page.goto("/" + locale + path);
        await expect(page.locator("html")).toHaveAttribute("lang", locale);
        await expect(page.getByRole("combobox", { name: label })).toHaveValue(
          locale,
        );
        await expect(page.locator('a[href="#main"]')).toHaveAccessibleName(
          skip,
        );
        await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
          "href",
          origin + "/" + locale + path,
        );
        for (const lang of [...Object.keys(languages), "x-default"]) {
          await expect(
            page.locator('link[rel="alternate"][hreflang="' + lang + '"]'),
          ).toHaveAttribute(
            "href",
            origin + "/" + (lang === "x-default" ? "en" : lang) + path,
          );
        }
        const caseStudy = path === "/projects/ourtrip" || path === "/projects/playwright-automation-framework" || path === "/projects/rest-assured-api-testing" || path === "/projects/performance-testing-lab";
        await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", origin + "/" + locale + path);
        await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", await page.title());
        await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(path && !caseStudy ? 1 : 0);
        expect(await page.title()).toContain(
          !path ? role : caseStudy ? study : status,
        );
        const description = await page
          .locator('meta[name="description"]')
          .getAttribute("content");
        expect(description).toContain(
          !path
            ? role
            : caseStudy
              ? await page.locator(".intro").innerText()
              : status,
        );
        if (!path)
          await expect(page.locator('#contact a[href="https://www.linkedin.com/in/liviaemb/"]')).toHaveAccessibleName(
            contact,
          );
      }
    },
  );
}

for (const path of [
  "?from=test#contact",
  "/projects/ourtrip#chapter-4",
  "/projects/playwright-automation-framework#chapter-3",
  "/projects/ai-powered-testing#main",
]) {
  test("language switch preserves " + path, async ({ page }) => {
    await page.goto("/en" + path);
    const target = page.locator("#" + path.split("#")[1]);
    await expect(target).toBeInViewport();
    for (const locale of ["pt-BR", "es", "fr", "en"]) {
      await page.locator("select[name=language]").selectOption(locale);
      await expect(page).toHaveURL("/" + locale + path);
      await expect(target).toBeInViewport();
    }
  });
}
test("manual scrolling overrides a stale section link", async ({ page }) => {
  await page.goto("/en#about");
  await page.locator("#work").evaluate((el) => el.scrollIntoView());
  await page.locator("select[name=language]").selectOption("fr");
  await expect(page).toHaveURL("/fr#work");
  await expect(page.locator("#work-title")).toBeInViewport();
});
