"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDown, ChevronDown, Flag, ListChecks, Trophy, UserRound } from "lucide-react";
import { useId, useState } from "react";
import { track } from "@vercel/analytics";
import type { Content, ProjectSlug } from "@/content";
import { useReducedMotionSafe } from "./Reveal";

type Study = Content["projects"]["items"][ProjectSlug]["caseStudy"];
type Labels = Content["projects"]["caseLabels"];

/** Caso de estudio desplegable bajo cada proyecto: reto, papel, decisiones, resultados y, si hay, galería y arquitectura. */
export function CaseStudy({
  slug,
  study,
  labels,
  open: openLabel,
  close: closeLabel,
}: {
  slug: string;
  study: Study;
  labels: Labels;
  open: string;
  close: string;
}) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotionSafe();
  const panelId = useId();

  return (
    <div className="mt-10 border-t border-line sm:mt-12">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          setOpen((o) => !o);
          if (!open) track("case_study_open", { project: slug });
        }}
        className="group flex w-full items-center justify-between gap-4 py-5 text-left"
      >
        <span className="font-display text-[15px] font-semibold tracking-[-0.01em] text-ink transition-colors group-hover:text-accent">
          {open ? closeLabel : openLabel}
        </span>
        <span className="grid size-9 place-items-center rounded-full border border-line-strong text-ink-soft transition-[transform,border-color,color] duration-300 group-hover:border-accent-bright/50 group-hover:text-accent">
          <ChevronDown aria-hidden className={`size-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            key="panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.45, ease: [0.23, 1, 0.32, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-4">
              <div className="grid gap-4 lg:grid-cols-2">
                <Block icon={<Flag className="size-4" aria-hidden />} title={labels.challenge}>
                  <p className="text-[15px] leading-relaxed text-ink-soft">{study.challenge}</p>
                </Block>
                <Block icon={<UserRound className="size-4" aria-hidden />} title={labels.role}>
                  <p className="text-[15px] leading-relaxed text-ink-soft">{study.role}</p>
                </Block>
                <Block icon={<ListChecks className="size-4" aria-hidden />} title={labels.decisions}>
                  <ol className="space-y-3">
                    {study.decisions.map((d, i) => (
                      <li key={d} className="flex gap-3 text-[15px] leading-relaxed text-ink-soft">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent-bright/15 text-[11px] font-semibold tabular-nums text-accent">
                          {i + 1}
                        </span>
                        {d}
                      </li>
                    ))}
                  </ol>
                </Block>
                <Block icon={<Trophy className="size-4" aria-hidden />} title={labels.results} accent>
                  <ul className="space-y-3">
                    {study.results.map((r) => (
                      <li key={r} className="flex gap-3 text-[15px] font-medium leading-relaxed text-ink">
                        <span aria-hidden className="mt-[0.62em] size-1.5 shrink-0 rounded-full bg-ok" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </Block>
              </div>

              {study.architecture && (
                <div className="mt-4 rounded-2xl border border-line bg-surface/50 p-5 sm:p-6">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">{labels.architecture}</h4>
                  <div className="mt-5 flex flex-col items-stretch gap-3 lg:flex-row lg:items-center">
                    <Node strong>{study.architecture.client}</Node>
                    <Connector />
                    <Node strong>{study.architecture.api}</Node>
                    <Connector />
                    <div className="grid flex-[1.6] grid-cols-2 gap-2">
                      {study.architecture.services.map((s) => (
                        <Node key={s}>{s}</Node>
                      ))}
                    </div>
                  </div>
                  <p className="mt-4 text-sm text-muted">{study.architecture.caption}</p>
                </div>
              )}

              {study.gallery && (
                <div className="mt-4">
                  <h4 className="sr-only">{labels.gallery}</h4>
                  <div className="grid gap-4 lg:grid-cols-12">
                    {study.gallery
                      .filter((g) => g.kind === "wide")
                      .map((g) => (
                        <figure key={g.src} className="overflow-hidden rounded-2xl border border-line-strong bg-stage lg:col-span-6">
                          <Image src={g.src} alt={g.alt} width={1600} height={900} sizes="(min-width: 1024px) 600px, 100vw" className="h-full w-full object-cover object-top" />
                        </figure>
                      ))}
                    <div className="grid grid-cols-3 gap-3 lg:col-span-6">
                      {study.gallery
                        .filter((g) => g.kind === "phone")
                        .map((g) => (
                          <figure key={g.src} className="overflow-hidden rounded-[18px] border border-line-strong bg-stage">
                            <Image src={g.src} alt={g.alt} width={720} height={1280} sizes="(min-width: 1024px) 200px, 33vw" className="aspect-[9/16] w-full object-cover object-top" />
                          </figure>
                        ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Block({ icon, title, children, accent }: { icon: React.ReactNode; title: string; children: React.ReactNode; accent?: boolean }) {
  return (
    <section
      className={`rounded-2xl border p-5 sm:p-6 ${accent ? "border-ok/30 bg-ok/[0.05]" : "border-line bg-surface/50"}`}
    >
      <h4 className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] ${accent ? "text-ok" : "text-muted"}`}>
        {icon}
        {title}
      </h4>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Node({ children, strong }: { children: React.ReactNode; strong?: boolean }) {
  return (
    <div
      className={`flex-1 rounded-xl border px-4 py-3 text-center text-sm font-medium ${
        strong ? "border-accent-bright/40 bg-accent-bright/[0.08] text-ink" : "border-line-strong bg-bg text-ink-soft"
      }`}
    >
      {children}
    </div>
  );
}

function Connector() {
  return (
    <span aria-hidden className="flex justify-center text-accent lg:rotate-[-90deg]">
      <ArrowDown className="size-4" />
    </span>
  );
}
