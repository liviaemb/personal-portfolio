import { pageMetadata } from "../../../seo";
import Image from "next/image";
import { StickyHeader, Language } from "../../../controls";
import { translate, locales, type Props } from "../../../messages";
import writes from "../../../projects/rest-assured/allure-writes.png";
import { restAssured, slug } from "../../../projects/rest-assured";
import { ProjectLinks, Chapter } from "../../../projects/components";

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const { copy, cover } = restAssured(locale);
  return pageMetadata(
    locale,
    "/" + locale + slug,
    "REST Assured API Testing · " + copy.study + " — LÍVIA MOURA",
    copy.summary,
    cover.src,
  );
}
export default async function CaseStudy({ params }: Props) {
  const { locale } = await params;
  const t = translate(locale),
    project = restAssured(locale),
    { copy } = project;
  const back = (
    <a href={"/" + locale + "#work"}>
      <span aria-hidden="true">←</span> {t("work")}
    </a>
  );
  return (
    <div id="top" className="case automation">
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
            <h1 lang="en" className="mt-4">
              {project.name}
            </h1>
            <p className="intro mb-6">{copy.summary}</p>
            <ProjectLinks project={project} />
          </div>
          <div className="bg-panel p-[5%]">
            <Image
              preload
              src={project.cover}
              sizes="(min-width:900px) 40vw, 85vw"
              alt={copy.alt}
            />
          </div>
        </div>
        <Chapter number={1} title={copy.risk}>
          <p>{copy.filters}</p>
        </Chapter>
        <Chapter number={2} title={copy.routes}>
          <div>
            <p>{copy.comments}</p>
            <code className="block break-all">GET /posts/1/comments</code>
            <code className="block break-all">GET /comments?postId=1</code>
          </div>
        </Chapter>
        <Chapter number={3} title={copy.patch}>
          <div>
            <p>{copy.writes}</p>
            <a
              className="block"
              href={writes.src}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src={writes}
                sizes="(min-width:900px) 52vw, 90vw"
                alt={copy.writesAlt}
              />
            </a>
          </div>
        </Chapter>
        <Chapter number={4} title={copy.result}>
          <div>
            <p>{copy.suite}</p>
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
