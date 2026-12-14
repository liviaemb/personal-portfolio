import { Language, Study } from "../controls";
import { translate, Props, locales } from "../messages";
export default async function Home({ params }: Props) {
  const { locale } = await params,
    t = translate(locale);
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
      <header>
        {brand}
        <nav>
          {(["about", "work", "experience", "contact"] as const).map((id) => (
            <a key={id} href={"#" + id}>
              {t(id)}
            </a>
          ))}
        </nav>
        <Language {...{ locale, locales }} label={t("language")} />
      </header>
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
          <Study caption={t("figure")} change={t("change")} />
        </div>
        {(
          ["about", "work", "experience", "stack", "cert", "contact"] as const
        ).map((id, i) => (
          <section key={id} id={id}>
            <h2>
              <small>/ 0{i + 1}</small>
              {t(id === "experience" ? "career" : id)}
            </h2>
            {id === "about" ? (
              <div>
                <p className="intro">{t("bio")}</p>
                <p className="mt-5">{t("approach")}</p>
              </div>
            ) : id === "work" ? (
              <article>
                <h3>OURTRIP</h3>
                <small>{t("project")}</small>
              </article>
            ) : id === "experience" ? (
              <ul className="profile-list">
                {jobs.map(([company, title, start, end]) => (
                  <li key={start}>
                    <small>
                      <DateLabel month={start} locale={locale} /> –{" "}
                      {end ? (
                        <DateLabel month={end} locale={locale} />
                      ) : (
                        t("present")
                      )}
                    </small>
                    <h3 lang="en">{title}</h3>
                    {company}
                  </li>
                ))}
              </ul>
            ) : id === "stack" ? (
              <dl className="profile-list">
                {[
                  ["API", "REST Assured (Java), Postman, Bruno"],
                  ["End-to-end", "Playwright (TypeScript), Selenium (C#)"],
                  [t("performance"), "Apache JMeter"],
                  [t("management"), "Jira, Xray"],
                  ["CI/CD", "GitHub Actions"],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="font-bold">{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            ) : id === "cert" ? (
              <ul className="profile-list">
                {certificates.map(([title, issuer, month]) => (
                  <li key={title}>
                    <small>
                      {issuer} · <DateLabel month={month} locale={locale} />
                    </small>
                    <h3 lang="en">{title}</h3>
                  </li>
                ))}
              </ul>
            ) : (
              <p>
                <a
                  className="underline underline-offset-4 text-wine"
                  href="https://www.linkedin.com/in/liviaemb/"
                >
                  {t("linkedin")} ↗
                </a>
              </p>
            )}
          </section>
        ))}
      </main>
      <footer>
        {brand}
        <a href="#top">{t("top")} ↑</a>
      </footer>
    </div>
  );
}

const jobs = [
  ["Capgemini Engineering", "Senior QA Engineer", "2026-03", null],
  ["Avanade", "Quality Assurance Analyst", "2024-06", "2026-03"],
  ["Avanade", "Sr. Assoc, Business Quality Assurance", "2022-05", "2024-05"],
  ["Avanade", "Associate Full-Stack Developer", "2021-12", "2022-04"],
] as const;

const certificates = [
  ["GitHub Copilot", "Microsoft", "2026-07"],
  ["Microsoft Certified: Azure AI Fundamentals", "Microsoft", "2025-11"],
  ["Certified Tester Foundation Level (CTFL)", "ISTQB®", "2025-09"],
  ["Microsoft Certified: Power Platform Fundamentals", "Microsoft", "2023-02"],
  ["Microsoft Certified: Azure Data Fundamentals", "Microsoft", "2022-02"],
  ["Microsoft Certified: Azure Fundamentals", "Microsoft", "2022-01"],
] as const;

function DateLabel({ month, locale }: { month: string; locale: string }) {
  return (
    <time dateTime={month}>
      {new Intl.DateTimeFormat(locale, {
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      }).format(new Date(month + "-01"))}
    </time>
  );
}
