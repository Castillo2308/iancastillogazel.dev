"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Theme = "light" | "dark";

/** Botón circular de tema: el icono gira y se cruza; el cambio se revela en círculo desde el botón. */
export function ThemeToggle({ lightLabel, darkLabel }: { lightLabel: string; darkLabel: string }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setTheme((document.documentElement.dataset.theme as Theme) ?? "dark");
  }, []);

  function apply(next: Theme) {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
    setTheme(next);
  }

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };

    if (doc.startViewTransition && !reduce && btn.current) {
      const r = btn.current.getBoundingClientRect();
      const x = r.left + r.width / 2;
      const y = r.top + r.height / 2;
      const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      const t = doc.startViewTransition(() => apply(next));
      t.ready.then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 560, easing: "cubic-bezier(0.77, 0, 0.175, 1)", pseudoElement: "::view-transition-new(root)" },
        );
      });
      return;
    }
    const root = document.documentElement;
    root.classList.add("theme-switching");
    apply(next);
    window.setTimeout(() => root.classList.remove("theme-switching"), 360);
  }

  const dark = theme === "dark";
  return (
    <button
      ref={btn}
      type="button"
      onClick={toggle}
      aria-label={dark ? lightLabel : darkLabel}
      title={dark ? lightLabel : darkLabel}
      className="press relative grid size-10 place-items-center overflow-hidden rounded-full border border-line-strong bg-surface/50 text-ink-soft transition-[color,border-color,background-color] duration-200 hover:border-accent-bright/50 hover:text-ink"
    >
      <Sun
        aria-hidden
        className={`absolute size-[18px] transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          dark ? "rotate-90 scale-50 opacity-0" : "rotate-0 scale-100 opacity-100"
        }`}
      />
      <Moon
        aria-hidden
        className={`absolute size-[18px] transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          dark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-50 opacity-0"
        }`}
      />
    </button>
  );
}
