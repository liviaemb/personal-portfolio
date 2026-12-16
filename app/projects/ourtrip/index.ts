import content from "./content.json";
import cover from "./desktop.png";
import route from "./route.png";
import mobile from "./mobile.png";
import bookings from "./bookings.png";
import { notFound } from "next/navigation";
const source = "https://github.com/liviaemb/ourtrip-demo";
export const slug = "/projects/ourtrip";
export function ourtrip(locale: string) {
  const copy = content[locale as keyof typeof content];
  if (!copy) notFound();
  return {
    name: "OURTRIP",
    slug,
    cover,
    copy,
    links: [
      { label: copy.demo, href: "https://ourtrip-demo.pages.dev/" },
      { label: copy.source, href: source },
      { label: "CI", href: source + "/actions/runs/49920637533" },
    ],
    gallery: [
      { src: route, title: "The Route" },
      { src: mobile, title: "Split It" },
      { src: bookings, title: "Bookings" },
    ],
    items: [
      { value: "85", label: copy.cases },
      { value: "170", label: copy.bdd },
      { value: "20", label: copy.e2e },
      { value: "3", label: copy.unit },
      { value: "4", label: copy.jobs },
    ],
  };
}
export const modules = [
  "Home",
  "The Route",
  "My Money",
  "Split It",
  "Tickets",
  "Bookings",
  "Pictures",
  "The Recap",
] as const;
export const examples = `
  Scenario: Explore and reset a fictional trip
    Given I open the public portfolio without signing in
    When I navigate to the sample bookings and delete a stay
    Then the stay is still missing after reload
    When I reset the portfolio
    Then the original booking returns without any backend requests

  @negative @attachments
  Scenario: A PDF cannot be published as a gallery photo
    Given I open the sample gallery
    When I select a PDF for a new photo
    Then the gallery rejects the file and keeps both sample photos
`.trimEnd();
