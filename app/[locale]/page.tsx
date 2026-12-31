import { performanceLab } from "../projects/performance";
import { Beetle } from "../beetle";
import { Contact } from "../contact";
import { ProjectCard, UpcomingGrid } from "../projects/components";
import { restAssured } from "../projects/rest-assured";
import { playwright } from "../projects/playwright";
import { ourtrip } from "../projects/ourtrip";
import { Metrics } from "../metrics";
import { personalMetrics } from "../profile";
import {
  Timeline,
  Education,
  Stack,
  Certifications,
} from "../profile-sections";
import { SectionNavigation, StickyHeader, Language } from "../controls";
import { translate, Props, locales } from "../messages";
export default async function Home({ params }: Props) {
  const { locale } = await params,
    t = translate(locale);
  const sections = {
    about: (
      <div className="space-y-5">
        <h3>{t("headline")}</h3>
        <p className="intro">{t("bio")}</p>
        <p>{t("approach")}</p>
        <p>{t("domains")}</p>
      </div>
    ),
    experience: <Timeline t={t} locale={locale} />,
    work: (
      <div className="min-w-0">
        <ProjectCard project={ourtrip(locale)} locale={locale} />
        <ProjectCard project={playwright(locale)} locale={locale} />
        <ProjectCard project={restAssured(locale)} locale={locale} />
        <ProjectCard project={performanceLab(locale)} locale={locale} />
        <UpcomingGrid locale={locale} status={t("construction")} />
      </div>
    ),
    stack: <Stack t={t} />,
    education: <Education t={t} />,
    cert: <Certifications t={t} locale={locale} />,
    contact: (
      <Contact
        headline={t("contactHeadline")}
        intro={t("contactIntro")}
        linkedin={t("contactLinkedin")}
        github={t("contactGithub")}
      />
    ),
  };
  const ids = Object.keys(sections) as (keyof typeof sections)[];
  const brand = (
    <a className="brand" href="#top">
      LÍVIA MOURA
    </a>
  );
  return (
    <div id="top">
      <a href="#main" className="sr-only focus:not-sr-only">
        {t("skip")}
      </a>
      <StickyHeader>
        {brand}
        <SectionNavigation
          label={t("menu")}
          links={ids.map((id) => ({ id, label: t(id) }))}
        />
        <Language {...{ locale, locales }} label={t("language")} />
      </StickyHeader>
      <main id="main" tabIndex={-1}>
        <div className="hero">
          <div>
            <h1>
              LÍVIA
              <br /> MOURA
            </h1>
            <p className="role">{t("role")}</p>
            <p className="focus">{t("focus")}</p>
            <a className="cta" href="#work">
              {t("cta")} <span aria-hidden="true">↓</span>
            </a>
          </div>
          <Beetle />
        </div>
        {ids.map((id, i) => (
          <section
            tabIndex={-1}
            key={id}
            id={id}
            aria-labelledby={id + "-title"}
          >
            <h2 id={id + "-title"}>
              <small aria-hidden="true">/ 0{i + 1}</small>
              {t(id)}
            </h2>
            {sections[id]}
            {id === "about" && (
              <Metrics
                scope="personal"
                title={t("numbers")}
                items={personalMetrics.map(([value, key]) => ({
                  value,
                  label: t(key),
                }))}
              />
            )}
          </section>
        ))}
      </main>
      <footer>
        {brand}
        <a href="#top">
          {t("top")} <span aria-hidden="true">↑</span>
        </a>
      </footer>
    </div>
  );
}
