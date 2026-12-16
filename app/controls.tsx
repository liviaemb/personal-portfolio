"use client";
import { useRouter } from "next/navigation";
import { useState, useRef, useLayoutEffect } from "react";
const languageNames: Record<string, string> = {
  en: "English",
  "pt-BR": "Português (Brasil)",
  es: "Español",
  fr: "Français",
};

export function Language({
  locale,
  label,
  locales,
}: {
  locale: string;
  label: string;
  locales: string[];
}) {
  const router = useRouter();
  return (
    <label className="relative flex items-center">
      {locale.toUpperCase()} ﹀
      <select
        className="normal-case absolute inset-0 w-full opacity-0 cursor-pointer"
        aria-label={label}
        value={locale}
        onChange={(e) =>
          router.push(
            "/" +
              e.target.value +
              location.pathname.slice(locale.length + 1) +
              location.hash,
          )
        }
      >
        {locales.map((l) => (
          <option key={l} value={l} lang={l}>
            {languageNames[l] ?? l}
          </option>
        ))}
      </select>
    </label>
  );
}

export function StickyHeader({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const header = ref.current!;
    const style = document.documentElement.style;
    const measure = () =>
      style.setProperty("--header-height", header.offsetHeight + "px");
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    return () => {
      observer.disconnect();
      style.removeProperty("--header-height");
    };
  }, []);
  return <header ref={ref}>{children}</header>;
}

export function SectionNavigation({
  label,
  links,
}: {
  label: string;
  links: { id: string; label: string }[];
}) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <nav
      aria-label={label}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <button
        ref={toggle}
        className="menu-toggle"
        type="button"
        aria-label={label}
        aria-expanded={open}
        aria-controls="section-links"
        onClick={() => setOpen(!open)}
      >
        <svg
          aria-hidden="true"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d={open ? "M5 5L19 19M5 19L19 5" : "M2 5H22M2 12H22M2 19H22"} />
        </svg>
      </button>
      <div className="section-links" id="section-links">
        {links.map(({ id, label }) => (
          <a href={"#" + id} key={id} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}
