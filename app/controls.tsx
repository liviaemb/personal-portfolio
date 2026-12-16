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

export function Study({
  caption,
  change,
}: {
  caption: string;
  change: string;
}) {
  const [index, setIndex] = useState(0);
  return (
    <figure>
      <svg viewBox="-260 -245 520 490" aria-hidden="true">
        {[-1, 1].flatMap((x) =>
          [-1, 1].map((y) => (
            <path
              key={x + "," + y}
              transform={`translate(${x * 249} ${y * 234})`}
              d="M-7 0H7M0 -7V7"
              stroke="currentColor"
            />
          )),
        )}
        <g
          stroke="#78263D"
          strokeWidth="1.45"
          fill="none"
          transform="rotate(-34)"
        >
          {Array.from({ length: 112 }, (_, i) => {
            const a = (i * Math.PI) / 56;
            const x = 132 * Math.cos(a),
              y = 84 * Math.sin(a);
            return (
              <ellipse
                key={i}
                rx={119 + index * 5}
                ry={(53 + 12 * Math.sin(a * 3)).toFixed(3)}
                transform={`translate(${x.toFixed(3)} ${y.toFixed(3)}) rotate(${i * (1.607 + index * 1.607)})`}
              />
            );
          })}
        </g>
      </svg>
      <figcaption className="flex justify-between items-center">
        <span>
          Fig. 0{index + 1} — {caption}
        </span>
        <button aria-label={change} onClick={() => setIndex((index + 1) % 3)}>
          ↻
        </button>
      </figcaption>
    </figure>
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
