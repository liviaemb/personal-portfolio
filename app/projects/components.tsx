import { upcoming } from "./upcoming";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
type Project = {
  name: string;
  slug: string;
  cover: StaticImageData;
  copy: { summary: string; alt: string; read: string; study: string };
  links: { label: string; href: string }[];
};
function ExternalArrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className="inline-block size-[1em] align-middle"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path d="M3 13 13 3M3 3h10v10" />
    </svg>
  );
}
export function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-bold text-accent">
      {project.links.map(({ label, href }) => (
        <a
          className="underline underline-offset-4 py-2"
          key={href}
          target="_blank"
          rel="noopener noreferrer"
          href={href}
        >
          {label} <ExternalArrow />
        </a>
      ))}
    </div>
  );
}
export function ProjectCard({
  project,
  locale,
}: {
  project: Project;
  locale: string;
}) {
  return (
    <article className="featured-project">
      <div>
        <small>{project.copy.study}</small>
        <h3 lang="en">{project.name}</h3>
        <p>{project.copy.summary}</p>
      </div>
      <Image
        src={project.cover}
        alt={project.copy.alt}
        sizes="(min-width:1000px) 26vw, 82vw"
      />
      <div className="project-actions">
        <Link
          className="cta"
          target="_blank"
          rel="noopener noreferrer"
          href={"/" + locale + project.slug}
        >
          {project.copy.read}
          <span className="sr-only"> — {project.name}</span>
          <ExternalArrow />
        </Link>
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}
export function Chapter({
  number,
  title,
  children,
}: {
  number: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={"chapter-" + number}>
      <h2 id={"chapter-" + number}>
        <small aria-hidden>/ 0{number}</small>
        {title}
      </h2>
      {children}
    </section>
  );
}

export function UpcomingGrid({
  locale,
  status,
}: {
  locale: string;
  status: string;
}) {
  return (
    <div className="upcoming">
      {upcoming.map(({ slug, title, theme }, i) => (
        <Link
          key={slug}
          href={`/${locale}/projects/${slug}`}
          target="_blank"
          rel="noopener noreferrer"
          className={theme}
        >
          <span aria-hidden="true" className="flex justify-between font-mono">
            / 0{i + 4}
            <span>↗</span>
          </span>
          <h3 lang="en">{title}</h3>
          <small>{status}</small>
        </Link>
      ))}
    </div>
  );
}
