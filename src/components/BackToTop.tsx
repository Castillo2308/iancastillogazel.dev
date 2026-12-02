"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { scrollToId } from "./Providers";

/** Botón flotante para volver al inicio; aparece después de la primera pantalla. */
export function BackToTop({ label }: { label: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => scrollToId("home")}
      aria-label={label}
      title={label}
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      className={`press fixed bottom-5 right-5 z-40 grid size-12 place-items-center rounded-full border border-line-strong bg-bg/85 text-ink shadow-[0_10px_30px_-12px_rgb(2_8_23/0.5)] backdrop-blur-md transition-[opacity,translate,background-color,color] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-accent-bright hover:text-accent-ink sm:bottom-7 sm:right-7 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <ArrowUp className="size-5" aria-hidden />
    </button>
  );
}
