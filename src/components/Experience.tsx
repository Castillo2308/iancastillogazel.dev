import { GraduationCap, Languages } from "lucide-react";
import type { Content } from "@/content";
import { Reveal, SectionHeading } from "./Reveal";

const BARS = [0, 1, 2, 3, 4, 5];

export function Experience({ c }: { c: Content }) {
  const e = c.experience;
  return (
    <section id="experience" aria-labelledby="experience-title" className="border-t border-line py-24 sm:py-32 lg:py-36">
      <div className="container-x">
        <SectionHeading label={e.label} id="experience-title" title={e.title}>
          {e.intro}
        </SectionHeading>

        <div className="mt-14 grid gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          {/* Experiencia */}
          <div className="relative lg:col-span-7">
            <span aria-hidden className="absolute bottom-2 left-[5px] top-2 w-px bg-gradient-to-b from-accent-bright/70 via-line-strong to-transparent" />
            <ol>
              {e.jobs.map((job, i) => (
                <Reveal as="li" key={job.role + job.org} delay={i * 0.05} className="relative pb-12 pl-9 last:pb-0 sm:pb-14 sm:pl-10">
                  <span
                    aria-hidden
                    className={`absolute left-0 top-[7px] size-[11px] rounded-full border-2 border-accent-bright ${
                      i === 0 ? "bg-accent-bright shadow-[0_0_0_5px_rgb(56_189_248/0.15)]" : "bg-bg"
                    }`}
                  />
                  {(job.period || job.kind) && (
                    <p className="mb-2 text-sm text-muted">
                      {job.period && <span className="tabular-nums">{job.period}</span>}
                      {job.period && job.kind && " · "}
                      {job.kind}
                    </p>
                  )}
                  <h3 className="font-display text-[1.4rem] font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-[1.6rem]">
                    {job.role}
                  </h3>
                  <p className="mt-1 text-[15px] font-medium text-accent">{job.org}</p>
                  <p className="mt-4 max-w-[60ch] leading-relaxed text-ink-soft">{job.summary}</p>
                  <ul className="mt-4 space-y-2.5">
                    {job.points.map((pt) => (
                      <li key={pt} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                        <span aria-hidden className="mt-[0.75em] h-px w-3 shrink-0 bg-line-strong" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <ul aria-label={e.techLabel} className="mt-5 flex flex-wrap gap-1.5">
                    {job.tags.map((t) => (
                      <li key={t} className="rounded-md bg-surface px-2.5 py-1 text-xs font-medium text-ink-soft">
                        {t}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </ol>
          </div>

          {/* Formación e idiomas */}
          <div className="space-y-12 lg:col-span-4 lg:col-start-9">
            <Reveal>
              <h3 className="flex items-center gap-2.5 font-display text-lg font-semibold tracking-[-0.01em] text-ink">
                <GraduationCap className="size-5 text-accent" strokeWidth={1.8} aria-hidden />
                {e.educationTitle}
              </h3>
              <ul className="mt-5 space-y-3">
                {e.education.map((ed) => (
                  <li
                    key={ed.school}
                    className={`rounded-2xl border p-5 ${
                      ed.upcoming ? "border-dashed border-accent-bright/50 bg-accent-bright/[0.04]" : "border-line bg-surface/40"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm tabular-nums text-muted">{ed.period}</span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.02em] ${
                          ed.upcoming ? "bg-accent-bright/15 text-accent" : "bg-surface text-ink-soft"
                        }`}
                      >
                        {ed.status}
                      </span>
                    </div>
                    <p className="mt-3 font-display text-[1.05rem] font-semibold leading-snug tracking-[-0.01em] text-ink">
                      {ed.degree}
                    </p>
                    <p className="mt-0.5 text-[15px] text-ink-soft">{ed.school}</p>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.08}>
              <h3 className="flex items-center gap-2.5 font-display text-lg font-semibold tracking-[-0.01em] text-ink">
                <Languages className="size-5 text-accent" strokeWidth={1.8} aria-hidden />
                {e.languagesTitle}
              </h3>
              <ul className="mt-5 divide-y divide-line rounded-2xl border border-line bg-surface/40">
                {e.languages.map((l) => (
                  <li key={l.name} className="flex items-center justify-between gap-4 px-5 py-4">
                    <div>
                      <p className="font-medium text-ink">{l.name}</p>
                      <p className="text-sm text-muted">
                        {l.level}
                        {l.detail && ` · ${l.detail}`}
                      </p>
                    </div>
                    <span className="flex items-center gap-1" aria-hidden>
                      {BARS.map((i) => {
                        // Cada barra se llena según el valor; admite medias barras (p. ej. 5.5).
                        const fill = Math.max(0, Math.min(1, l.value - i));
                        return (
                          <span key={i} className="relative h-1.5 w-4 overflow-hidden rounded-full bg-line-strong">
                            {fill > 0 && (
                              <span className="absolute inset-y-0 left-0 rounded-full bg-accent-bright" style={{ width: `${fill * 100}%` }} />
                            )}
                          </span>
                        );
                      })}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
