"use client";

import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/data/site";
import { Logo } from "./icons";
import { ThemeToggle } from "./ThemeToggle";
import { useActiveSection } from "./useActiveSection";
import { scrollToId } from "./Providers";

const ids = nav.map((n) => n.id);

export function Navbar() {
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Menú móvil: Escape lo cierra, se cierra al pasar a escritorio y el foco entra en el panel.
  useEffect(() => {
    if (!open) return;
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
    scrollToId(id);
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300 ${
        scrolled || open ? "border-line bg-bg/85 backdrop-blur-xl" : "border-transparent"
      }`}
    >
      <nav aria-label="Principal" className="container-x flex h-16 items-center justify-between gap-6 lg:h-[72px]">
        <a
          href="#inicio"
          onClick={(e) => go(e, "inicio")}
          className="flex min-w-0 items-center gap-3 rounded-md"
        >
          <Logo className="h-7 w-9 shrink-0 text-accent-bright" />
          <span className="hidden min-w-0 leading-tight min-[400px]:block">
            <span className="block truncate font-display text-[15px] font-semibold tracking-[-0.01em] text-ink">{site.name}</span>
            <span className="block truncate text-xs text-muted">{site.role}</span>
          </span>
          <span className="sr-only min-[400px]:hidden">{site.name}</span>
          <span className="sr-only">, volver al inicio</span>
        </a>

        <ul className="hidden items-center lg:flex">
          {nav.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => go(e, item.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative block px-3.5 py-[25px] text-[14px] font-medium transition-colors duration-200 xl:px-4 ${
                    isActive ? "text-accent" : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      aria-hidden
                      className="absolute inset-x-3 -bottom-px h-[2px] rounded-full bg-accent-bright"
                      transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
          <button
            ref={toggleRef}
            type="button"
            className="press grid size-11 place-items-center rounded-full border border-line-strong text-ink lg:hidden"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={menuRef}
            id="menu-movil"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.26, ease: [0.23, 1, 0.32, 1] }}
            className="overflow-hidden border-t border-line lg:hidden"
          >
            <ul className="container-x flex flex-col py-2">
              {nav.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.03 * i, duration: 0.22 }}
                >
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => go(e, item.id)}
                    aria-current={active === item.id ? "location" : undefined}
                    className={`flex items-center justify-between border-b border-line py-4 font-display text-[1.6rem] font-semibold tracking-tight last:border-b-0 ${
                      active === item.id ? "text-accent" : "text-ink"
                    }`}
                  >
                    {item.label}
                    <span className="text-sm font-normal tabular-nums text-muted" aria-hidden>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
