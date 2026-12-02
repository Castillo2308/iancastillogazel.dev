"use client";

import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useEffect, useId, useState, useTransition } from "react";
import { track } from "@vercel/analytics";
import { locales, pathFor, type Lang } from "@/i18n";

/**
 * Selector ES / EN segmentado. La pastilla se desliza al idioma elegido, el contenido
 * se desvanece y la nueva versión aparece conservando la sección en la que estabas.
 */
export function LanguageSwitch({ lang, label, hint }: { lang: Lang; label: string; hint: string }) {
  const router = useRouter();
  const [current, setCurrent] = useState<Lang>(lang);
  const [, startTransition] = useTransition();
  const uid = useId();

  // Al montar la nueva versión: quita el fundido y vuelve a la sección donde estaba el usuario.
  useEffect(() => {
    setCurrent(lang);
    const root = document.documentElement;
    let section: string | null = null;
    try {
      section = sessionStorage.getItem("lang-section");
      sessionStorage.removeItem("lang-section");
    } catch {}
    if (section) {
      const el = document.getElementById(section);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - (section === "home" ? 0 : 84);
        const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number, o: object) => void } }).__lenis;
        if (lenis) lenis.scrollTo(top, { immediate: true, force: true });
        else window.scrollTo({ top, behavior: "auto" });
      }
    }
    requestAnimationFrame(() => root.classList.remove("lang-out"));
  }, [lang]);

  function choose(next: Lang) {
    if (next === current) return;
    setCurrent(next);
    track("language_switch", { to: next });
    // Recuerda la sección visible para restaurarla en el otro idioma.
    const ids = ["home", "about", "projects", "experience", "skills", "contact"];
    const visible = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean)
      .reverse()
      .find((el) => el!.getBoundingClientRect().top <= window.innerHeight * 0.35);
    try {
      if (visible) sessionStorage.setItem("lang-section", visible.id);
    } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.documentElement.classList.add("lang-out");
    window.setTimeout(
      () => startTransition(() => router.push(pathFor(next), { scroll: false })),
      reduce ? 0 : 180,
    );
  }

  return (
    <div
      role="group"
      aria-label={label}
      className="relative flex h-10 items-center rounded-full border border-line-strong bg-surface/50 p-1 text-[12px] font-semibold tracking-[0.04em]"
    >
      {locales.map((l) => {
        const active = current === l;
        return (
          <button
            key={l}
            type="button"
            onClick={() => choose(l)}
            aria-pressed={active}
            lang={l}
            title={l === lang ? undefined : hint}
            className={`relative z-10 grid h-8 w-9 place-items-center rounded-full transition-[color,background-color] ${
              active ? "bg-accent-bright text-accent-ink delay-300 duration-150" : "bg-transparent text-muted duration-200 hover:text-ink"
            }`}
          >
            {active && (
              <motion.span
                layoutId={`lang-thumb-${uid}`}
                aria-hidden
                className="absolute inset-0 -z-10 rounded-full bg-accent-bright shadow-[0_2px_10px_-2px_rgb(56_189_248/0.55)]"
                transition={{ type: "spring", bounce: 0.18, duration: 0.45 }}
              />
            )}
            {l.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
