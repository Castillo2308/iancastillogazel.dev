"use client";

import Image from "next/image";
import { type MotionValue, motion, useScroll, useTransform } from "motion/react";
import { useReducedMotionSafe } from "./Reveal";
import { ArrowDown, ArrowRight, Download } from "lucide-react";
import { TrackedLink } from "./TrackedLink";
import { useRef } from "react";
import { profile, type Content } from "@/content";
import { BrandIcon } from "./icons";
import { scrollToId } from "./Providers";
import portrait from "../../public/images/ian-castillo-gazel-desarrollador-full-stack.webp";

const stack: { name: string; icon: string; size?: string }[] = [
  { name: "React", icon: "react" },
  { name: "Next.js", icon: "nextjs" },
  { name: "JavaScript", icon: "javascript" },
  { name: "TypeScript", icon: "typescript" },
  { name: "Python", icon: "python" },
  { name: "PHP", icon: "php" },
  { name: "Node.js", icon: "nodejs" },
  { name: "MySQL", icon: "mysql", size: "size-9" },
  { name: "GitHub", icon: "github" },
];

const jumps = [
  { n: "01", id: "about" },
  { n: "02", id: "projects" },
  { n: "03", id: "contact" },
] as const;

export type HeroContent = Pick<Content, "hero" | "specialties" | "nav" | "ui" | "lang">;

export function Hero({ c }: { c: HeroContent }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "5%"]);


  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    scrollToId(id);
  };

  return (
    <section
      id="home"
      ref={ref}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-16 lg:pt-[76px]"
    >
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0 -z-10 opacity-60" />

      <div className="container-x relative z-10 flex flex-1 flex-col justify-center pb-6 pt-8 sm:pt-12 lg:py-12">
        <div className="max-w-[640px] lg:max-w-[50%] xl:max-w-[720px]">
          {profile.available && (
            <p style={{ "--d": "0.12s" } as React.CSSProperties} className="hero-in inline-flex items-center gap-2.5 rounded-full border border-accent-bright/40 bg-accent-bright/[0.07] px-3.5 py-1.5 text-[12px] font-semibold tracking-[0.05em] text-accent sm:px-4 sm:py-2"
            >
              <span className="size-2 rounded-full bg-ok shadow-[0_0_0_4px_rgb(34_197_94/0.15)]" aria-hidden />
              {c.hero.available}
            </p>
          )}

          <h1 id="hero-title" className="mt-6 font-display font-extrabold leading-[1] tracking-[-0.035em]">
            <span className="block overflow-hidden pb-[0.06em]">
              <span
                style={{ "--d": "0.18s" } as React.CSSProperties}
                className="hero-line block text-[clamp(2.35rem,8.4vw,2.9rem)] text-ink sm:text-[3.4rem] lg:text-[clamp(2.6rem,4.15vw,4.1rem)] xl:whitespace-nowrap"
              >
                {profile.name}
              </span>
            </span>{" "}
            <span className="block overflow-hidden pb-[0.08em]">
              <span
                style={{ "--d": "0.26s" } as React.CSSProperties}
                className="hero-line block text-[clamp(2.35rem,8.4vw,2.9rem)] sm:text-[3.4rem] lg:text-[clamp(2.6rem,4.15vw,4.1rem)] xl:whitespace-nowrap"
              >
                <span className="whitespace-nowrap text-accent">{c.hero.rolePrefix}</span>{" "}
                <span className="whitespace-nowrap text-ink">{c.hero.roleSuffix}</span>
              </span>
            </span>
          </h1>

          <p className="mt-4 text-[15px] font-medium text-ink-soft sm:text-base">
            {c.specialties.join(" · ")}
          </p>

          <p className="mt-6 max-w-[30ch] text-[clamp(1.35rem,2.1vw,1.9rem)] leading-[1.25] tracking-[-0.015em] text-ink-soft"
          >
            {c.hero.tagline[0]}
            <span className="font-semibold text-accent">{c.hero.tagline[1]}</span>
            {c.hero.tagline[2]}
          </p>

          <p className="mt-4 max-w-[48ch] text-[1.0625rem] leading-relaxed text-muted">
            {c.hero.intro}
          </p>

          <div style={{ "--d": "0.54s" } as React.CSSProperties} className="hero-in mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href="#projects"
              onClick={(e) => go(e, "projects")}
              className="press group inline-flex h-12 items-center gap-3 rounded-full bg-accent-bright px-6 text-[15px] font-semibold text-accent-ink transition-[background-color,box-shadow] duration-200 hover:bg-[#5ccbfa] hover:shadow-[0_8px_28px_-10px_rgb(56_189_248/0.7)] sm:h-[52px] sm:px-7"
            >
              {c.hero.ctaProjects}
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
            </a>
            <TrackedLink
              event="cv_download"
              data={{ lang: c.lang, from: "hero" }}
              href={profile.cv[c.lang]}
              download
              className="press inline-flex h-12 items-center gap-2.5 rounded-full border border-line-strong px-6 text-[15px] font-medium text-ink transition-colors duration-200 hover:border-ink/40 hover:bg-ink/[0.04] sm:h-[52px] sm:px-7"
            >
              <Download className="size-[18px]" aria-hidden />
              {c.hero.ctaCv}
              <span className="sr-only"> (PDF)</span>
            </TrackedLink>
          </div>

          <ul
            style={{ "--d": "0.60s" } as React.CSSProperties}
            aria-label={c.hero.stackLabel}
            className="hero-in mt-9 flex flex-wrap items-center gap-x-5 gap-y-4 sm:gap-x-7 lg:gap-x-4 xl:gap-x-7"
          >
            {stack.map((s) => (
              <li
                key={s.name}
                className="brand-trigger relative grid size-11 place-items-center rounded-xl transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-1 hover:bg-ink/[0.05]"
              >
                <BrandIcon name={s.icon} className={s.size ?? "size-7"} title={s.name} />
                <span className="tip" aria-hidden>
                  {s.name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Retrato: debajo del texto en móvil, a la derecha a toda altura en escritorio */}
      <div
        className="hero-photo relative mx-auto h-[min(112vw,540px)] w-full max-w-[620px] sm:h-[600px] lg:absolute lg:bottom-[72px] lg:right-0 lg:top-[76px] lg:z-0 lg:mx-0 lg:h-auto lg:w-[47%] lg:max-w-[860px] xl:w-[52%]"
      >
        <PortraitArt y={photoY} alt={c.hero.portraitAlt} />
      </div>

      {/* Barra inferior */}
      <div className="relative z-10 border-t border-line bg-bg/80 backdrop-blur-sm lg:bg-transparent lg:backdrop-blur-none">
        <nav aria-label={c.ui.jumpTo} className="container-x flex h-16 items-center justify-between lg:h-[72px]">
          <a
            href="#about"
            onClick={(e) => go(e, "about")}
            className="group inline-flex items-center gap-3 py-2 text-sm text-ink-soft transition-colors hover:text-ink"
          >
            {c.ui.scroll}
            <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden />
          </a>
          <ol className="flex items-center">
            {jumps.map((j) => (
              <li key={j.n}>
                <a
                  href={`#${j.id}`}
                  onClick={(e) => go(e, j.id)}
                  className="group relative flex items-center gap-2 px-2.5 py-3 text-sm tabular-nums text-muted transition-colors hover:text-ink sm:px-3"
                >
                  <span aria-hidden>{j.n}</span>
                  <span className="sr-only xl:not-sr-only xl:text-xs">{c.nav[j.id]}</span>
                  <span
                    aria-hidden
                    className="absolute inset-x-1 bottom-0 h-[2px] origin-left scale-x-0 rounded-full bg-accent-bright transition-transform duration-300 group-hover:scale-x-100 lg:-bottom-[13px]"
                  />
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}

function PortraitArt({ y, alt }: { y: MotionValue<string>; alt: string }) {
  return (
    <div className="portrait-clip absolute inset-0 overflow-hidden bg-stage">
      <div
        aria-hidden
        className="absolute left-[30%] top-[8%] size-[70%] rounded-full bg-[radial-gradient(circle,rgb(2_132_199/0.22),transparent_65%)]"
      />
      <motion.div style={{ y }} className="absolute inset-0">
        <Image
          src={portrait}
          alt={alt}
          fill
          priority
          fetchPriority="high"
          placeholder="blur"
          sizes="(min-width: 1280px) 52vw, (min-width: 1024px) 47vw, (min-width: 640px) 620px, 100vw"
          className="portrait-img object-cover object-[62%_top]"
        />
      </motion.div>
      <div aria-hidden className="portrait-fade absolute inset-0" />
    </div>
  );
}
