"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { type Project, projects } from "@/data/projects";
import { BrandIcon } from "./icons";
import { Reveal, SectionHeading } from "./Reveal";

export function Projects() {
  return (
    <section id="proyectos" aria-labelledby="proyectos-title" className="border-t border-line bg-surface/40 py-20 sm:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading label="Proyectos" id="proyectos-title" title="Proyectos seleccionados">
          Sitios y aplicaciones web que diseñé y desarrollé: turismo, producción audiovisual y una plataforma de seguridad ciudadana.
        </SectionHeading>

        <ol className="mt-14 space-y-20 sm:mt-20 sm:space-y-28 lg:space-y-36">
          {projects.map((p, i) => (
            <ProjectRow key={p.slug} project={p} index={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function domainOf(url: string) {
  try {
    return new URL(url).host.replace(/^www\./, "") + new URL(url).pathname.replace(/\/$/, "");
  } catch {
    return url;
  }
}

function ProjectRow({ project: p, index }: { project: Project; index: number }) {
  const flip = index % 2 === 1;
  const num = String(index + 1).padStart(2, "0");
  const titleId = `project-${p.slug}`;

  return (
    <li className="grid items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-14">
      <div className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
        <ProjectVisual project={p} />
      </div>

      <Reveal delay={0.1} className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
        <div className="flex items-baseline gap-4 text-sm">
          <span className="font-display font-semibold tabular-nums text-accent">{num}</span>
          <span className="text-muted">{p.category}</span>
        </div>
        <h3
          id={titleId}
          className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.02] tracking-[-0.03em] text-ink"
        >
          {p.name}
        </h3>
        {p.client && p.client !== p.name && <p className="mt-2 text-[15px] text-ink-soft">{p.client}</p>}
        <p className="mt-5 text-[1.0625rem] leading-[1.7] text-muted">{p.description}</p>

        <ul className="mt-6 space-y-2.5">
          {p.highlights.map((h) => (
            <li key={h} className="flex gap-3 text-[15px] leading-relaxed text-ink-soft">
              <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-accent-bright" />
              {h}
            </li>
          ))}
        </ul>

        <ul aria-label="Tecnologías utilizadas" className="mt-7 flex flex-wrap gap-2">
          {p.tech.map((t) => (
            <li key={t} className="rounded-full border border-line-strong px-3 py-1 text-[13px] text-ink-soft">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="press group inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-bg transition-colors duration-200 hover:bg-accent-bright hover:text-accent-ink"
          >
            {p.urlLabel ?? "Ver proyecto"}
            <span className="sr-only"> de {p.name} (se abre en una pestaña nueva)</span>
            <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          {p.github && (
            <a
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline inline-flex items-center gap-2 py-1 text-sm font-medium text-ink"
            >
              <BrandIcon name="github" className="size-4" />
              GitHub
              <span className="sr-only">: repositorio de {p.name} (se abre en una pestaña nueva)</span>
            </a>
          )}
        </div>
        {p.note && <p className="mt-4 text-[13px] text-muted">{p.note}</p>}
      </Reveal>
    </li>
  );
}

function ProjectVisual({ project: p }: { project: Project }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "-6%"]);

  return (
    <motion.a
      ref={ref}
      href={p.url}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={-1}
      title={`Abrir ${p.name}`}
      initial={{ clipPath: reduce ? "inset(0% 0% 0% 0% round 18px)" : "inset(10% 6% 10% 6% round 18px)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 18px)" }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: 1, ease: [0.77, 0, 0.175, 1] }}
      className="group block rounded-[18px] border border-line-strong bg-surface shadow-[0_30px_80px_-40px_rgb(2_8_23/0.45)]"
    >
      {/* browser chrome */}
      <div className="flex h-10 items-center gap-3 border-b border-line px-4">
        <span aria-hidden className="flex gap-1.5">
          <i className="size-2.5 rounded-full bg-line-strong" />
          <i className="size-2.5 rounded-full bg-line-strong" />
          <i className="size-2.5 rounded-full bg-line-strong" />
        </span>
        <span className="mx-auto max-w-[70%] truncate rounded-md bg-bg/70 px-3 py-1 text-xs text-muted">
          {domainOf(p.url)}
        </span>
        <ArrowUpRight
          aria-hidden
          className="size-4 text-muted transition-[transform,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
        />
      </div>

      <div className="relative aspect-[16/10] overflow-hidden rounded-b-[17px] bg-stage">
        {p.gallery ? (
          <PhoneGallery images={p.gallery} alt={p.imageAlt} />
        ) : (
          p.image && (
            <motion.div style={{ y }} className="absolute inset-x-0 top-0 -bottom-[8%]">
              <Image
                src={p.image}
                alt={p.imageAlt}
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
              />
            </motion.div>
          )
        )}
      </div>
    </motion.a>
  );
}

function PhoneGallery({ images, alt }: { images: string[]; alt: string }) {
  return (
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgb(2_132_199/0.35),transparent_60%)]">
      <span className="sr-only">{alt}</span>
      <div className="absolute inset-0 flex items-center justify-center gap-[3%] px-[8%] pt-[6%]">
        {images.slice(0, 3).map((src, i) => (
          <div
            key={src}
            className={`relative aspect-[9/19] h-[92%] overflow-hidden rounded-[clamp(12px,2vw,26px)] border border-white/15 bg-black shadow-2xl transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] ${
              i === 1 ? "-translate-y-[4%] group-hover:-translate-y-[7%]" : "translate-y-[6%] group-hover:translate-y-[4%]"
            }`}
          >
            <Image src={src} alt="" fill sizes="(min-width: 1024px) 18vw, 30vw" className="object-cover object-top" />
          </div>
        ))}
      </div>
    </div>
  );
}
