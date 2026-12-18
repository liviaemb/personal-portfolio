import Image from "next/image";
import { roles, certificates, stack, education } from "./profile";
import type { translate } from "./messages";
type Props = { locale: string; t: ReturnType<typeof translate> };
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
function Skills({ tools }: { tools: string }) {
  return <div className="mt-4 font-mono text-sm">{tools}</div>;
}
export function Timeline({ locale, t }: Props) {
  function period(start: string, end: string | null) {
    return (
      <small>
        <DateLabel month={start} locale={locale} /> –{" "}
        {end ? <DateLabel month={end} locale={locale} /> : t("present")}
      </small>
    );
  }
  return (
    <ol className="timeline">
      {roles.map((job) => (
        <li key={job.company}>
          {period(job.start, job.end)}
          <h3>{job.company}</h3>
          <p className="font-bold text-accent mb-5">{t(job.role)}</p>
          {"projects" in job ? (
            job.projects.map(([name, start, end, key]) => (
              <details key={key}>
                <summary>
                  <span>
                    {name}
                    {period(start, end)}
                  </span>
                </summary>
                <div>
                  <p>{t(key)}</p>
                  <Skills tools={t(`${key}Skills` as const)} />
                </div>
              </details>
            ))
          ) : (
            <details>
              <summary>
                <span>{t("currentClient")}: Bradesco</span>
              </summary>
              <div>
                <p>
                  {t("lead")} {t("mentor")}
                </p>
                <Skills tools={job.tools} />
              </div>
            </details>
          )}
        </li>
      ))}
    </ol>
  );
}
export function Stack({ t }: Pick<Props, "t">) {
  return (
    <dl className="profile-list">
      {stack.map(([key, value]) => (
        <div key={key}>
          <dt className="font-bold">{key === "ci" ? "CI/CD" : t(key)}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
export function Education({ t }: Pick<Props, "t">) {
  return (
    <ul className="profile-list">
      {education.map((key) => (
        <li key={key}>
          <h3>{t(key)}</h3>
        </li>
      ))}
    </ul>
  );
}
export function Certifications({ t, locale }: Props) {
  return (
    <ul className="profile-list">
      {certificates.map(({ name, issuer, month, badge, verificationUrl }) => (
        <li key={name}>
          {badge && <Image src={badge} width={72} height={72} alt="" />}
          <small>
            {issuer} · <DateLabel month={month} locale={locale} />
          </small>
          <h3 lang="en">{name}</h3>
          {verificationUrl && (
            <a
              className="underline"
              target="_blank"
              rel="noopener noreferrer"
              href={verificationUrl}
            >
              {t("verify")} — {name}
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}
