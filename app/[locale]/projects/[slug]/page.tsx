import { notFound } from "next/navigation";
import { Language, StickyHeader } from "../../../controls";
import { locales, translate } from "../../../messages";
import { upcoming } from "../../../projects/upcoming";

export const dynamicParams = false;
export function generateStaticParams() {
  return upcoming.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ locale: string; slug: string }> };
async function projectData(params: Props["params"]) {
  const { locale, slug } = await params;
  const project = upcoming.find((item) => item.slug === slug);
  if (!project) notFound();
  return { locale, project, t: translate(locale) };
}

export async function generateMetadata({ params }: Props) {
  const { locale, project, t } = await projectData(params);
  const path = "/projects/" + project.slug;
  const description = project.title + " · " + t("construction");
  return {
    title: description + " — LÍVIA MOURA",
    description,
    robots: { index: false },
    alternates: {
      canonical: "/" + locale + path,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, "/" + l + path])),
        "x-default": "/en" + path,
      },
    },
  };
}

export default async function UpcomingPage({ params }: Props) {
  const { locale, project, t } = await projectData(params);
  return (
    <div id="top">
      <a href="#main" className="sr-only focus:not-sr-only">
        {t("skip")}
      </a>
      <StickyHeader>
        <a className="brand" href={"/" + locale}>
          LÍVIA MOURA
        </a>
        <Language locale={locale} locales={locales} label={t("language")} />
      </StickyHeader>
      <main id="main" tabIndex={-1} className="py-8">
        <a className="text-sm font-bold" href={"/" + locale + "#work"}>
          <span aria-hidden="true">←</span> {t("work")}
        </a>
        <div className={project.theme + " mt-8 p-[6%]"}>
          <small>{t("construction")}</small>
          <h1
            lang="en"
            style={{ fontSize: "min(10vw, 8rem)" }}
            className="mt-8"
          >
            {project.title}
          </h1>
        </div>
      </main>
    </div>
  );
}
