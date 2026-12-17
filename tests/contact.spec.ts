import { test, expect } from "@playwright/test";

const locales = {
  en: ["Let's connect.", "Connect on LinkedIn", "Explore my GitHub"],
  "pt-BR": ["Vamos conversar.", "Conecte-se pelo LinkedIn", "Conheça meu GitHub"],
  es: ["Hablemos.", "Conecta conmigo en LinkedIn", "Explora mi GitHub"],
  fr: ["Échangeons.", "Contactez-moi sur LinkedIn", "Découvrez mon GitHub"],
} as const;

for (const [locale, [heading, linkedin, github]] of Object.entries(locales)) {
  test(`editorial contact section in ${locale}`, async ({ page }) => {
    await page.goto(`/${locale}#contact`);
    const contact = page.locator("#contact");
    await expect(contact.getByRole("heading", { name: heading })).toBeVisible();

    const links = contact.locator(".contact-link");
    await expect(links).toHaveCount(2);
    await expect(contact.locator("form")).toHaveCount(0);
    await expect(contact.locator('a[href^="mailto:"]')).toHaveCount(0);

    for (const [name, href] of [
      [linkedin, "https://www.linkedin.com/in/liviaemb/"],
      [github, "https://github.com/liviaemb"],
    ]) {
      const link = contact.getByRole("link", { name });
      await expect(link).toHaveAttribute("href", href);
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", /noopener noreferrer/);
      await link.focus();
      await expect(link).toBeFocused();
    }

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(overflow).toBe(false);
  });
}
