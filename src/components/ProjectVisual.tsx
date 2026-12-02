"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { useReducedMotionSafe } from "./Reveal";

function hostOf(url: string) {
  try {
    const u = new URL(url);
    return u.host.replace(/^www\./, "") + (u.pathname.split("/")[1] ? `/${u.pathname.split("/")[1]}` : "");
  } catch {
    return url;
  }
}

export function ProjectVisual({
  name,
  url,
  image,
  alt,
  cta,
  newTab,
}: {
  name: string;
  url: string;
  image: string;
  alt: string;
  cta: string;
  newTab: string;
}) {
  const p = { name, url, image };
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-2.5%", "2.5%"]);

  return (
    <motion.a
      ref={ref}
      href={p.url}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={-1}
      title={`${cta} · ${p.name}`}
      initial={{ clipPath: "inset(8% 5% 8% 5% round 22px)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 22px)" }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: reduce ? 0.3 : 1.1, ease: [0.77, 0, 0.175, 1] }}
      className="group relative block aspect-[16/10] overflow-hidden rounded-[22px] border border-line-strong bg-stage shadow-[0_40px_90px_-50px_rgb(2_8_23/0.6)]"
    >
      <motion.div style={{ y }} className="absolute -inset-y-[3%] inset-x-0">
        <Image
          src={p.image}
          alt={alt}
          fill
          quality={82}
          sizes="(min-width: 1280px) 760px, (min-width: 1024px) 58vw, 100vw"
          className="object-cover object-top transition-transform duration-[900ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.035]"
        />
      </motion.div>

      {/* Capa de interacción: aparece al pasar el cursor */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-[#080D18]/75 via-[#080D18]/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      <div
        aria-hidden
        className="absolute inset-x-4 bottom-4 flex translate-y-3 items-center justify-between opacity-0 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-y-0 group-hover:opacity-100 sm:inset-x-6 sm:bottom-6"
      >
        <span className="rounded-full border border-white/20 bg-black/40 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
          {hostOf(p.url)}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#080D18]">
          {cta}
          <ArrowUpRight className="size-4" />
        </span>
      </div>
      <span className="sr-only">({newTab})</span>
    </motion.a>
  );
}
