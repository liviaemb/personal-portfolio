import cover from "./allure-overview.png";
import content from "./content.json";
import { notFound } from "next/navigation";

export const slug = "/projects/rest-assured-api-testing";
const repo = "https://github.com/liviaemb/rest-assured-api-testing";
export function restAssured(locale: string) {
  const copy = content[locale as keyof typeof content];
  if (!copy) notFound();
  return {
    name: "REST Assured API Testing",
    slug,
    cover,
    copy,
    links: [
      { label: copy.source, href: repo },
      {
        label: copy.scenario,
        href: repo + "/blob/4184548/src/test/resources/features/collections.feature",
      },
      { label: "CI · 19/19", href: repo + "/actions/runs/52594447925" },
    ],
  };
}
