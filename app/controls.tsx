"use client";
import { useRouter } from "next/navigation";
import { useState, useRef, useLayoutEffect, useSyncExternalStore } from "react";
const languageNames: Record<string, string> = {
  en: "English",
  "pt-BR": "Português (Brasil)",
  es: "Español",
  fr: "Français",
};

// A reader may have scrolled away from the last navigation link.
function currentFragment() {
  const headerBottom =
    document.querySelector("header")?.getBoundingClientRect().bottom ?? 0;
  const target = document.getElementById(location.hash.slice(1));
  if (target) {
    const { top, bottom } = target.getBoundingClientRect();
    if (
      top < innerHeight &&
      bottom > headerBottom &&
      (top >= 0 || target.matches("section"))
    )
      return location.hash;
  }

  // Use the section just below the sticky header, allowing for pixel rounding.
  const sections = Array.from(document.querySelectorAll("main > section"));
  const visible = sections.find((section) => {
    const { top, bottom } = section.getBoundingClientRect();
    return top <= headerBottom + 2 && bottom > headerBottom + 2;
  });
  const id = visible?.id || visible?.getAttribute("aria-labelledby");
  return id ? "#" + id : "";
}

const themeLabels: Record<string, [string, string]> = {
  en: ["Switch to dark mode", "Switch to light mode"],
  "pt-BR": ["Ativar modo escuro", "Ativar modo claro"],
  es: ["Activar modo oscuro", "Activar modo claro"],
  fr: ["Activer le mode sombre", "Activer le mode clair"],
};

function Theme({ locale }: { locale: string }) {
  const isDark = useSyncExternalStore(
    (notify) => {
      window.addEventListener("portfolio-themechange", notify);
      return () => window.removeEventListener("portfolio-themechange", notify);
    },
    () => document.documentElement.dataset.theme === "dark",
    () => false,
  );

  useLayoutEffect(() => {
    // Restore the explicit choice after client-side locale navigation.
    // Light is always the default, regardless of OS preferences.
    let saved = false;
    try {
      saved = localStorage.getItem("theme") === "dark";
    } catch {
      // Storage may be unavailable.
    }
    document.documentElement.dataset.theme = saved ? "dark" : "light";
    window.dispatchEvent(new Event("portfolio-themechange"));
  }, [locale]);

  const toggle = () => {
    const next = document.documentElement.dataset.theme !== "dark";
    document.documentElement.dataset.theme = next ? "dark" : "light";
    window.dispatchEvent(new Event("portfolio-themechange"));
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // Allow switching themes even when storage is unavailable.
    }
  };

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-pressed={isDark}
      aria-label={themeLabels[locale][isDark ? 1 : 0]}
      title={themeLabels[locale][isDark ? 1 : 0]}
    >
      {isDark ? (
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
        </svg>
      ) : (
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.8 14.5A9 9 0 0 1 9.5 3.2 9 9 0 1 0 20.8 14.5Z" />
        </svg>
      )}
    </button>
  );
}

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
    <div className="header-preferences">
      <label className="relative flex items-center">
        <span aria-hidden="true">{locale.toUpperCase()} ﹀</span>
        <select
          className="normal-case absolute inset-0 w-full opacity-0 cursor-pointer"
          aria-label={label}
          name="language"
          value={locale}
          onChange={(e) =>
            router.push(
              "/" +
                e.target.value +
                location.pathname.slice(locale.length + 1) +
                location.search +
                currentFragment(),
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
      <Theme locale={locale} />
    </div>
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
