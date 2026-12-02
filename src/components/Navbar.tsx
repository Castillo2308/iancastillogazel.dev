"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { profile, sectionIds, type Content } from "@/content";
import { BrandIcon, LinkedInIcon, Logo } from "./icons";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageSwitch } from "./LanguageSwitch";
import { useActiveSection } from "./useActiveSection";
import { scrollToId } from "./Providers";

const ids = [...sectionIds];
const ease = [0.23, 1, 0.32, 1] as const;

export type NavbarContent = Pick<Content, "lang" | "role" | "nav" | "ui">;

export function Navbar({ c }: { c: NavbarContent }) {
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Menú móvil: bloquea el scroll, Escape lo cierra y el foco entra en el panel.
  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    if (!open) {
      lenis?.start();
      document.documentElement.style.overflow = "";
      return;
    }
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    menuRef.current?.querySelector<HTMLAnchorElement>("a")?.focus({ preventScroll: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  function go(e: React.MouseEvent, id: string) {
    e.preventDefault();
    setOpen(false);
    // Espera a que el menú libere el scroll antes de desplazarse.
    requestAnimationFrame(() => scrollToId(id));
  }

  const floating = scrolled || open;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div
        className={`pointer-events-auto mx-auto transition-[max-width,margin,padding] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          floating ? "mt-2 max-w-[1220px] px-2 sm:mt-3 sm:px-4" : "mt-0 max-w-[1440px] px-0"
        }`}
      >
        <div
          className={`relative overflow-hidden border transition-[background-color,border-color,border-radius,box-shadow] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
            floating
              ? "rounded-[22px] border-line-strong bg-bg/75 shadow-[0_10px_40px_-18px_rgb(2_8_23/0.45)] backdrop-blur-xl backdrop-saturate-150"
              : "rounded-none border-transparent bg-transparent"
          }`}
        >
          <nav
            aria-label={c.ui.sections}
            className={`flex items-center justify-between gap-4 px-4 transition-[height] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] sm:px-6 ${
              floating ? "h-[60px]" : "h-16 lg:h-[76px] lg:px-10 xl:px-14"
            }`}
          >
            <a href="#home" onClick={(e) => go(e, "home")} className="group flex min-w-0 items-center gap-3 rounded-lg">
              <Logo className="h-7 w-9 shrink-0 text-accent-bright transition-transform duration-300 group-hover:-translate-y-px" />
              <span className="hidden min-w-0 leading-tight min-[420px]:block">
                <span className="block truncate font-display text-[15px] font-semibold tracking-[-0.01em] text-ink">
                  {profile.name}
                </span>
                <span className="block truncate text-xs text-muted">{c.role}</span>
              </span>
              <span className="sr-only min-[420px]:hidden">{profile.name}</span>
              <span className="sr-only">, {c.ui.backHome}</span>
            </a>

            <ul className="hidden items-center gap-0.5 lg:flex">
              {ids.map((id) => {
                const isActive = active === id;
                return (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      onClick={(e) => go(e, id)}
                      aria-current={isActive ? "location" : undefined}
                      className={`group relative isolate block rounded-full px-3.5 py-2 text-[14px] font-medium transition-colors duration-200 xl:px-4 ${
                        isActive ? "text-ink" : "text-ink-soft hover:text-ink"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          aria-hidden
                          className="absolute inset-0 -z-10 rounded-full border border-line-strong bg-surface"
                          transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                        />
                      )}
                      <span
                        aria-hidden
                        className="absolute inset-0 -z-20 scale-90 rounded-full bg-ink/[0.05] opacity-0 transition-[opacity,transform] duration-300 group-hover:scale-100 group-hover:opacity-100"
                      />
                      {c.nav[id]}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <LanguageSwitch lang={c.lang} label={c.ui.language} hint={c.ui.switchTo} />
              <ThemeToggle lightLabel={c.ui.lightMode} darkLabel={c.ui.darkMode} />
              <button
                ref={toggleRef}
                type="button"
                className="press grid size-10 place-items-center rounded-full border border-line-strong bg-surface/50 text-ink lg:hidden"
                aria-label={open ? c.ui.closeMenu : c.ui.openMenu}
                aria-expanded={open}
                aria-controls="mobile-menu"
                onClick={() => setOpen((o) => !o)}
              >
                <span className="relative block size-5">
                  <Menu
                    aria-hidden
                    className={`absolute inset-0 size-5 transition-[transform,opacity] duration-300 ${open ? "rotate-90 opacity-0" : "opacity-100"}`}
                  />
                  <X
                    aria-hidden
                    className={`absolute inset-0 size-5 transition-[transform,opacity] duration-300 ${open ? "opacity-100" : "-rotate-90 opacity-0"}`}
                  />
                </span>
              </button>
            </div>
          </nav>

          {/* Progreso de lectura */}
          <motion.span
            aria-hidden
            style={{ scaleX: progress }}
            className={`absolute inset-x-0 bottom-0 h-px origin-left bg-accent-bright/80 transition-opacity duration-500 ${
              floating ? "opacity-100" : "opacity-0"
            }`}
          />

          <AnimatePresence>
            {open && (
              <motion.div
                ref={menuRef}
                id="mobile-menu"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease }}
                className="overflow-hidden lg:hidden"
              >
                <div className="max-h-[calc(100svh-90px)] overflow-y-auto border-t border-line px-4 pb-5 pt-2 sm:px-6">
                  <ul>
                    {ids.map((id, i) => (
                      <motion.li
                        key={id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.05 + 0.035 * i, duration: 0.35, ease }}
                      >
                        <a
                          href={`#${id}`}
                          onClick={(e) => go(e, id)}
                          aria-current={active === id ? "location" : undefined}
                          className={`flex items-center justify-between border-b border-line py-3.5 font-display text-[1.65rem] font-semibold tracking-tight ${
                            active === id ? "text-accent" : "text-ink"
                          }`}
                        >
                          {c.nav[id]}
                          <span className="text-sm font-normal tabular-nums text-muted" aria-hidden>
                            {String(i + 1).padStart(2, "0")}
                          </span>
                        </a>
                      </motion.li>
                    ))}
                  </ul>
                  <div className="mt-5 flex items-center justify-end gap-3">
                    <div className="flex gap-2">
                      <a
                        href={profile.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`GitHub (${c.ui.newTab})`}
                        className="grid size-10 place-items-center rounded-full border border-line-strong text-ink"
                      >
                        <BrandIcon name="github" className="size-[18px]" />
                      </a>
                      <a
                        href={profile.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`LinkedIn (${c.ui.newTab})`}
                        className="grid size-10 place-items-center rounded-full border border-line-strong text-[#0A66C2] dark:text-[#4A9AEA]"
                      >
                        <LinkedInIcon className="size-[18px]" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
