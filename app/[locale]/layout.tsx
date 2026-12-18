import { pageMetadata } from "../seo";
import localFont from "next/font/local";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "../globals.css";
import { locales, translate, Props } from "../messages";
const manrope = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--manrope",
  display: "swap",
});
const space = localFont({
  src: "../../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2",
  weight: "300 700",
  variable: "--space",
  display: "swap",
});
export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}
export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = translate(locale);
  return pageMetadata(
    locale,
    "/" + locale,
    "LÍVIA MOURA — " + t("role"),
    t("role") + " · 5+ " + t("years") + " · " + t("focus"),
  );
}
export default async function Layout({
  children,
  params,
}: Props & { children: React.ReactNode }) {
  return (
    <html
      className={manrope.variable + " " + space.variable}
      lang={(await params).locale}
      suppressHydrationWarning
    >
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
