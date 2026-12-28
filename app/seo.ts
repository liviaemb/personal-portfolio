import type { Metadata } from "next";
import { locales } from "./messages";

export const origin = new URL(process.env.SITE_URL || "https://liviamoura.com")
  .origin;
const ogLocales: Record<string, string> = {
  en: "en_US",
  "pt-BR": "pt_BR",
  es: "es_ES",
  fr: "fr_FR",
};

export function pageMetadata(
  locale: string,
  canonical: string,
  title: string,
  description: string,
  image = "/apple-icon.png",
): Metadata {
  const suffix = canonical.slice(locale.length + 1);
  return {
    metadataBase: new URL(origin),
    title,
    description,
    alternates: {
      canonical,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, "/" + l + suffix])),
        "x-default": "/en" + suffix,
      },
    },
    openGraph: {
      type: "website",
      title,
      description,
      url: canonical,
      locale: ogLocales[locale],
      images: [image],
    },
  };
}
