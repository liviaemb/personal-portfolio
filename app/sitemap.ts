import { slug as performanceLab } from "./projects/performance";
import type { MetadataRoute } from "next";
import { locales } from "./messages";
import { origin } from "./seo";
import { slug as automation } from "./projects/playwright";
import { slug as api } from "./projects/rest-assured";
import { slug } from "./projects/ourtrip";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) =>
    ["", slug, automation, api, performanceLab].map((path) => ({ url: origin + "/" + locale + path })),
  );
}
