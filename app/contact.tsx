type ContactProps = {
  headline: string;
  intro: string;
  linkedin: string;
  github: string;
};

const channels = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/liviaemb/",
    className: "contact-linkedin",
  },
  {
    name: "GitHub",
    href: "https://github.com/liviaemb",
    className: "contact-github",
  },
] as const;

export function Contact({ headline, intro, linkedin, github }: ContactProps) {
  const labels = { LinkedIn: linkedin, GitHub: github };
  return (
    <div className="contact-panel">
      <div className="contact-copy">
        <h3>{headline}</h3>
        <p>{intro}</p>
      </div>
      <div className="contact-links">
        {channels.map(({ name, href, className }) => (
          <a
            key={name}
            className={`contact-link ${className}`}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={labels[name]}
          >
            <span>{name}</span>
            <span aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
    </div>
  );
}
