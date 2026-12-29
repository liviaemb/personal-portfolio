import cover from "./allure.png";
import content from "./content.json";
import { notFound } from "next/navigation";

export const slug = "/projects/playwright-automation-framework";
const repo = "https://github.com/liviaemb/playwright-automation-framework";
export function playwright(locale: string) {
  const copy = content[locale as keyof typeof content];
  if (!copy) notFound();
  return {
    name: "Playwright Automation Framework",
    slug,
    cover,
    copy,
    links: [
      { label: copy.source, href: repo },
      {
        label: copy.scenario,
        href: repo + "/blob/13253d2/tests/features/cart.feature",
      },
      { label: "CI · 128/128", href: repo + "/actions/runs/52523458668" },
    ],
  };
}
