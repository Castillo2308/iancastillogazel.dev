import { BadgeCheck } from "lucide-react";
import { certifications, type Content } from "@/content";
import { BrandIcon, GlyphIcon } from "./icons";
import { Reveal, SectionHeading } from "./Reveal";

export function Skills({ c }: { c: Content }) {
  const s = c.skills;
  return (
    <section id="skills" aria-labelledby="skills-title" className="section-surface border-t border-line py-24 sm:py-32 lg:py-36">
      <div className="container-x">
        <SectionHeading label={s.label} id="skills-title" title={s.title}>
          {s.intro}
        </SectionHeading>

        <div className="mt-14 grid gap-x-12 gap-y-2 lg:grid-cols-2">
          {s.groups.map((g, i) => (
            <Reveal key={g.title} delay={(i % 2) * 0.06} className="border-t border-line py-7">
              <h3 className="font-display text-[15px] font-semibold tracking-[-0.01em] text-ink-soft">{g.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {g.items.map((it) => (
                  <li
                    key={it.name}
                    className="group inline-flex h-11 items-center gap-2.5 rounded-xl border border-line-strong bg-bg px-3.5 text-[14.5px] font-medium text-ink shadow-[0_1px_0_rgb(2_8_23/0.03)] transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-0.5 hover:border-ink/25 hover:shadow-[0_10px_24px_-14px_rgb(2_8_23/0.35)]"
                  >
                    {it.icon ? (
                      <BrandIcon name={it.icon} className="size-[19px] shrink-0" />
                    ) : it.glyph ? (
                      <GlyphIcon name={it.glyph} color={it.color} className="size-[19px] shrink-0" />
                    ) : null}
                    {it.name}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <div className="mt-20 sm:mt-24">
          <Reveal className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
            <h3 className="font-display text-[clamp(1.5rem,2.6vw,2rem)] font-bold tracking-[-0.03em] text-ink">{s.certsTitle}</h3>
            <p className="text-sm text-muted">{s.certsNote}</p>
          </Reveal>
          <ul className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert) => (
              <li key={cert.name} className="flex items-start gap-3.5 bg-bg p-5 transition-colors duration-200 hover:bg-surface/60 sm:p-6">
                <BadgeCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-accent" strokeWidth={1.8} />
                <div className="min-w-0">
                  <p className="font-medium leading-snug text-ink">{cert.name}</p>
                  {(cert.issuer || cert.date) && (
                    <p className="mt-1 text-sm text-muted">
                      {cert.issuer}
                      {cert.issuer && cert.date && " · "}
                      {cert.date && <span className="tabular-nums">{cert.date[c.lang]}</span>}
                    </p>
                  )}
                </div>
              </li>
            ))}
            {Array.from({ length: (3 - (certifications.length % 3)) % 3 }).map((_, i) => (
              <li key={`f${i}`} aria-hidden className="hidden bg-bg lg:block" />
            ))}
            {certifications.length % 2 === 1 && <li aria-hidden className="hidden bg-bg sm:block lg:hidden" />}
          </ul>
        </div>
      </div>
    </section>
  );
}
