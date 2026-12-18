import "@fontsource-variable/manrope/index.css";
import "@fontsource-variable/space-grotesk/index.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "../globals.css";
import { locales, translate, Props } from "../messages";
export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}
export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = translate(locale);
  return {
    metadataBase: new URL(process.env.SITE_URL || "http://localhost:3000"),
    title: "LÍVIA MOURA — " + t("role"),
    description: t("role") + " · 5+ " + t("years") + " · " + t("focus"),
    alternates: {
      canonical: "/" + locale,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, "/" + l])),
        "x-default": "/en",
      },
    },
  };
}
export default async function Layout({
  children,
  params,
}: Props & { children: React.ReactNode }) {
  return (
    <html lang={(await params).locale} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
          try {
            const mode = localStorage.getItem("theme");
            if (mode === "light" || mode === "dark") {
              document.documentElement.dataset.theme = mode;
            }
          } catch {}
        `,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
