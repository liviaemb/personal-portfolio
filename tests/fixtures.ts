import { test as base } from "@playwright/test";
import { basename } from "node:path";
import { displayName, feature, label, story } from "allure-js-commons";

export { expect } from "@playwright/test";

const capitalizeFirst = (value: string) =>
  value.charAt(0).toLocaleUpperCase("en") + value.slice(1);

export const test = base.extend<{ reporting: void }>({
  reporting: [
    async ({ page, browserName }, use, info) => {
      const bdd = info.title.match(/^BDD: (.+?) — (.+)$/);
      await feature(capitalizeFirst(bdd?.[1] ?? basename(info.file, ".spec.ts")));
      await story(capitalizeFirst(bdd?.[2] ?? info.title));
      await displayName(capitalizeFirst(info.title));
      await label("browser", browserName);
      const locales = new Set<string>();
      page.on("framenavigated", (frame) => {
        if (frame !== page.mainFrame()) return;
        const locale = new URL(frame.url()).pathname.split("/")[1];
        if (["en", "pt-BR", "es", "fr"].includes(locale)) locales.add(locale);
      });
      await use();
      await label("locale", [...locales].join(" → ") || "API");
    },
    { auto: true },
  ],
});
