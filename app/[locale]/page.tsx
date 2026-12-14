import { Language, Study } from "../controls";
import { translate, Props, locales } from "../messages";
export default async function Home({ params }: Props) {
  const { locale } = await params,
    t = translate(locale);
  const brand = (
    <a className="brand flex items-center gap-3" href="#top">
      <svg width="30" height="30" viewBox="-15 -15 30 30" aria-hidden="true">
        {[0, 30, 60, 90, 120, 150].map((i) => (
          <path
            key={i}
            transform={`rotate(${i})`}
            d="M0 -15V15"
            stroke="#78263D"
            strokeWidth="4"
          />
        ))}
      </svg>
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
              <div>
                <h3>{t("role")}</h3>
                {t("history")}
              </div>
            ) : (
              <p>
                {t(
                  (
                    {
                      stack: "tools",
                      cert: "credentials",
                      contact: "links",
                    } as const
                  )[id],
                )}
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
