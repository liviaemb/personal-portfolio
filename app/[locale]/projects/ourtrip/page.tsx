import Image from "next/image";
import { StickyHeader, Language } from "../../../controls";
import { translate, locales, type Props } from "../../../messages";
import { Metrics } from "../../../metrics";
import { ourtrip, slug, modules, examples } from "../../../projects/ourtrip";
import { ProjectLinks, Chapter } from "../../../projects/components";

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const { copy } = ourtrip(locale);
  return {
    title: "OURTRIP · " + copy.study + " — LÍVIA MOURA",
    description: copy.summary,
    alternates: {
      canonical: "/" + locale + slug,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, "/" + l + slug])),
        "x-default": "/en" + slug,
      },
    },
  };
}
export default async function CaseStudy({ params }: Props) {
  const { locale } = await params;
  const t = translate(locale),
    project = ourtrip(locale),
    { copy } = project;
  const back = (
    <a href={"/" + locale + "#work"}>
      <span aria-hidden="true">←</span> {t("work")}
    </a>
  );
  return (
    <div id="top" className="case">
      <a href="#main" className="sr-only focus:not-sr-only">
        {t("skip")}
      </a>
      <StickyHeader>
        <a className="brand" href={"/" + locale}>
          LÍVIA MOURA
        </a>
        <Language locale={locale} locales={locales} label={t("language")} />
      </StickyHeader>
      <main id="main" tabIndex={-1}>
        <div className="pt-6 text-sm font-bold">{back}</div>
        <div className="hero">
          <div>
            <small className="bg-lime px-2 py-1">{copy.study}</small>
            <h1 className="mt-4">{project.name}</h1>
            <p className="intro mb-6">{copy.summary}</p>
            <ProjectLinks project={project} />
          </div>
          <div className="bg-lavender p-[5%]">
            <Image
              preload
              src={project.cover}
              sizes="(min-width:900px) 40vw, 85vw"
              alt={copy.alt}
            />
          </div>
        </div>
        <Chapter number={1} title={copy.modules}>
          <dl className="grid sm:grid-cols-2 gap-6">
            {modules.map((name) => (
              <div key={name}>
                <dt
                  lang="en"
                  className="font-display text-wine font-bold text-xl"
                >
                  {name}
                </dt>
                <dd>{copy[name]}</dd>
              </div>
            ))}
          </dl>
          <div className="col-span-full grid sm:grid-cols-3 gap-5 bg-lavender p-[4%]">
            {project.gallery.map(({ src, title }) => (
              <figure key={title}>
                <Image sizes="(min-width:640px) 26vw, 85vw" src={src} alt="" />
                <figcaption lang="en">{title}</figcaption>
              </figure>
            ))}
          </div>
        </Chapter>
        <Chapter number={2} title={copy.architecture}>
          <p>{copy.design}</p>
        </Chapter>
        <Chapter number={3} title={copy.privacy}>
          <p>{copy.storage}</p>
        </Chapter>
        <Chapter number={4} title={copy.strategy}>
          <p>{copy.tests}</p>
          <Metrics
            scope="project"
            project={project.name}
            title={copy.results}
            items={project.items}
          />
        </Chapter>
        <Chapter number={5} title={copy.examples}>
          <pre
            lang="en"
            className="whitespace-pre-wrap bg-ink text-cream p-5 text-sm leading-6"
          >
            <code>{examples}</code>
          </pre>
        </Chapter>
        <Chapter number={6} title="CI/CD">
          <div>
            <p>{copy.ci}</p>
            <ProjectLinks project={project} />
          </div>
        </Chapter>
      </main>
      <footer>
        {back}
        <a href="#top">
          {t("top")} <span aria-hidden="true">↑</span>
        </a>
      </footer>
    </div>
  );
}
