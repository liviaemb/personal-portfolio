import { test, expect } from "@playwright/test";
test("English default, keyboard skip link", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/en$/);
  await page.keyboard.press("Tab");
  await expect(page.getByText("Skip to content")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
});
for (const locale of ["en", "pt-BR", "es", "fr"]) {
  test("seven section links in " + locale, async ({ page }, info) => {
    await page.goto("/" + locale);
    const mobile = info.project.name === "mobile";
    const toggle = page.locator("nav button");
    const links = page.locator("nav a");
    const ids = [
      "about",
      "experience",
      "work",
      "stack",
      "education",
      "cert",
      "contact",
    ];
    await expect(links).toHaveCount(ids.length);
    if (mobile) {
      await expect(links.first()).toBeHidden();
      await toggle.press("Enter");
      await expect(toggle).toHaveAttribute("aria-expanded", "true");
      await page.keyboard.press("Tab");
      await expect(links.first()).toBeFocused();
      await page.keyboard.press("Escape");
      await expect(toggle).toBeFocused();
      await expect(links.first()).toBeHidden();
    } else {
      await expect(toggle).toBeHidden();
      expect(
        await links.evaluateAll(
          (nodes) =>
            new Set(nodes.map((n) => n.getBoundingClientRect().top)).size,
        ),
      ).toBe(1);
    }
    for (const [index, section] of ids.entries()) {
      if (mobile) await toggle.click();
      const link = links.nth(index);
      await expect(link).toHaveAttribute("href", "#" + section);
      await expect(page.locator("#" + section + "-title")).toContainText(
        await link.innerText(),
      );
      await link.click();
      if (mobile) await expect(link).toBeHidden();
      await expect(page.locator("#" + section)).toBeInViewport();
      await expect(page).toHaveURL("/" + locale + "#" + section);
      const header = page.locator("header");
      await expect(header).toHaveCSS("position", "sticky");
      const bounds = await header.evaluate((el) =>
        el.getBoundingClientRect().toJSON(),
      );
      expect(bounds.top).toBe(0);
      expect(
        await page
          .locator("#" + section)
          .evaluate((el) => el.getBoundingClientRect().top),
      ).toBeGreaterThanOrEqual(bounds.bottom - 1);
    }
    await page.locator("footer a").last().click();
    await expect(page.locator("h1")).toBeInViewport();
  });
}
test("switches languages without horizontal overflow", async ({ page }) => {
  await page.goto("/en");
  await expect(page.locator("select[name=language] option")).toHaveText([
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
    await page.locator("select[name=language]").selectOption(locale);
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    await expect(page.locator("nav a").first()).toHaveText(about);
    await expect(page.locator("#cert li")).toHaveCount(6);
    await expect(page.locator('#contact a[href="https://www.linkedin.com/in/liviaemb/"]')).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
});

const labels = {
  en: [
    "Education",
    "Background & expertise.",
    "financial services",
    "QA Analyst",
  ],
  "pt-BR": [
    "Formação",
    "Formação e experiência.",
    "financeiras",
    "Analista de QA",
  ],
  es: [
    "Formación",
    "Formación y experiencia.",
    "financieras",
    "Analista de QA",
  ],
  fr: ["Formation", "Parcours et expertise.", "financières", "Analyste QA"],
};
for (const [locale, [education, headline, bank, analyst]] of Object.entries(
  labels,
)) {
  test(
    "professional profile and keyboard disclosures: " + locale,
    async ({ page }) => {
      await page.goto("/" + locale);
      await expect(page.locator("h1")).toHaveText("LÍVIA MOURA");
      await expect(page.locator("header .brand")).toHaveText("LÍVIA MOURA");
      await expect(page.locator('meta[name="description"]')).toHaveAttribute(
        "content",
        /5\+/,
      );
      await expect(page.locator("#about h3").first()).toHaveText(headline);
      await expect(page.locator(".metrics dd")).toHaveText(["5+", "4", "3"]);
      await expect(page.locator("#experience")).toContainText(analyst);
      await expect(page.locator("#education h2")).toContainText(education);
      await expect(page.locator("#education li")).toHaveCount(4);
      await expect(page.locator("#stack dt")).toHaveCount(11);
      const technologies = page.locator("#stack dd");
      for (const tools of [
        "Postman, Bruno, Insomnia",
        "Azure DevOps, Jira, Xray, ClickUp",
        "GitHub Actions, Azure DevOps",
        "Cucumber, JUnit, xUnit",
        "GitHub Copilot, Microsoft Copilot, Claude, ChatGPT",
        "Visual Studio, Visual Studio Code, IntelliJ IDEA",
      ]) {
        await expect(technologies).toContainText([tools]);
      }
      await expect(page.locator("#experience details summary")).toContainText([/Bradesco/, /Bradesco/, /Hospital Albert Einstein/, /CNH Industrial/, /UnitedHealth Group \/ Amil/, /Azul Airlines/]);
      await expect(page.locator("#cert")).toContainText("CTFL v4");
      await expect(page.locator("#cert")).toContainText("AI-900");
      const entries = page.locator("#experience details");
      await expect(entries).toHaveCount(6);
      await expect(entries.first().locator("summary")).toContainText("Bradesco");
      await expect(entries.nth(1).locator("p")).toContainText(bank);
      await entries.first().locator("summary").focus();
      for (const entry of await entries.all()) {
        const summary = entry.locator("summary");
        await expect(summary).toBeFocused();
        await expect(entry.locator("p")).toBeHidden();
        await page.keyboard.press("Enter");
        await expect(entry.locator("p")).toBeVisible();
        const description = await entry.locator("p").innerText();
        expect(description.replace("Layer7", "")).not.toMatch(/[0-9%]/);
        await page.keyboard.press("Tab");
      }
      await expect(entries.nth(2)).toContainText("Microsoft Visual Studio");
      const skills = page.locator("#experience p + div:visible");
      await expect(skills).toHaveText([
        /^REST Assured, Playwright,/,
        /^REST Assured, Java,/,
        /^Visual Studio,/,
        /^Microsoft Power Virtual Agents,/,
        /Layer7, Azure API Management$/,
        /^Selenium, C#, Playwright, TypeScript,/,
      ]);
      await expect(page.locator("#experience strong")).toHaveCount(0);
      await expect(page.locator("details[open]")).toHaveCount(6);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      await page.keyboard.press("Shift+Tab");
      await page.keyboard.press("Space");
      await expect(entries.last().locator("p")).toBeHidden();
    },
  );
}
