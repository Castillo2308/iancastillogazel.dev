"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Theme = "light" | "dark";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setTheme((document.documentElement.dataset.theme as Theme) ?? "dark");
  }, []);

  function apply(next: Theme) {
    const root = document.documentElement;
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
    setTheme(next);
  }

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };

    // Circular reveal from the toggle when the browser supports View Transitions.
    if (doc.startViewTransition && !reduce && btn.current) {
      const r = btn.current.getBoundingClientRect();
      const x = r.left + r.width / 2;
      const y = r.top + r.height / 2;
      const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      const t = doc.startViewTransition(() => apply(next));
      t.ready.then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 520, easing: "cubic-bezier(0.77, 0, 0.175, 1)", pseudoElement: "::view-transition-new(root)" },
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
      aria-label={dark ? "Activar modo claro" : "Activar modo oscuro"}
      title={dark ? "Modo claro" : "Modo oscuro"}
      className="press group inline-flex h-10 items-center gap-1 rounded-full border border-line-strong bg-surface/60 p-1"
    >
      <span
        className={`grid size-8 place-items-center rounded-full transition-colors duration-200 ${
          dark ? "text-muted" : "bg-bg text-ink shadow-sm"
        }`}
      >
        <Sun className="size-4" strokeWidth={2} />
      </span>
      <span
        className={`grid size-8 place-items-center rounded-full transition-colors duration-200 ${
          dark ? "bg-accent-bright/15 text-accent-bright ring-1 ring-accent-bright/60" : "text-muted"
        }`}
      >
        <Moon className="size-4" strokeWidth={2} />
      </span>
    </button>
  );
}
