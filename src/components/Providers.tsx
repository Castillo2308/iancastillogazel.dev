"use client";

import { MotionConfig } from "motion/react";
import { useEffect } from "react";
import Lenis from "lenis";

/** Motion defaults + Lenis smooth scrolling (skipped when the user prefers reduced motion). */
export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      // Native anchor jumps still work; just no smooth inertia.
      return;
    }
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      anchors: { offset: -64 },
      autoRaf: true,
    });
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    return () => {
      lenis.destroy();
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}>
      {children}
    </MotionConfig>
  );
}

/** Scrolls to a section id, using Lenis when it is running. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
  if (lenis) lenis.scrollTo(el, { offset: id === "inicio" ? 0 : -64 });
  else el.scrollIntoView({ behavior: "auto", block: "start" });
  history.replaceState(null, "", id === "inicio" ? location.pathname : `#${id}`);
  // Lleva el foco a la sección para que el teclado y los lectores de pantalla continúen desde ahí.
  if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
  el.focus({ preventScroll: true });
}
