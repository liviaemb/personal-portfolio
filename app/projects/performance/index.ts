import { notFound } from "next/navigation";
import content from "./content.json";

export const slug = "/projects/performance-testing-lab";
const repo = "https://github.com/liviaemb/performance-testing-lab";
const revision = "b2db724f15ac15b19539f2b7d9cf4ca8639db33a";

export function performanceLab(locale: string) {
  const copy = content[locale as keyof typeof content];
  if (!copy) notFound();
  return {
    name: "Performance Testing Lab",
    slug,
    cover: { src: "/quickpizza.svg", width: 920, height: 560 },
    copy,
    links: [
      { label: copy.source, href: repo + "/tree/" + revision },
      { label: copy.test, href: repo + "/blob/" + revision + "/pizza.js" },
      { label: "CI · Smoke", href: repo + "/actions/runs/52978212312" },
    ],
  };
}
