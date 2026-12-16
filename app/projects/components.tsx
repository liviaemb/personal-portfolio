import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
type Project = {
  name: string;
  slug: string;
  cover: StaticImageData;
  copy: { summary: string; alt: string; read: string; study: string };
  links: { label: string; href: string }[];
};
export function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-bold text-wine">
      {project.links.map(({ label, href }) => (
        <a
          className="underline underline-offset-4 py-2"
          key={href}
          target="_blank"
          rel="noopener noreferrer"
          href={href}
        >
          {label} <span aria-hidden>↗</span>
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
    <article>
      <small>{project.copy.study}</small>
      <h3>{project.name}</h3>
      <Image
        src={project.cover}
        alt={project.copy.alt}
        sizes="(min-width:900px) 45vw, 80vw"
      />
      <p className="mt-6">{project.copy.summary}</p>
      <Link
        className="cta mb-5"
        target="_blank"
        rel="noopener noreferrer"
        href={"/" + locale + project.slug}
      >
        {project.copy.read}
        <span aria-hidden>↗</span>
      </Link>
      <ProjectLinks project={project} />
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
