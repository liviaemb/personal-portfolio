import type { MetadataRoute } from "next";
import { locales } from "./messages";
import { origin } from "./seo";
import { slug } from "./projects/ourtrip";

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) =>
    ["", slug].map((path) => ({ url: origin + "/" + locale + path })),
  );
}
