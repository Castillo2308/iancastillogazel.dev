import { BadgeCheck } from "lucide-react";
import { certifications, skillGroups } from "@/data/profile";
import { BrandIcon } from "./icons";
import { Reveal, SectionHeading } from "./Reveal";

export function Skills() {
  return (
    <section id="habilidades" aria-labelledby="habilidades-title" className="border-t border-line bg-surface/40 py-20 sm:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading label="Habilidades" id="habilidades-title" title="Habilidades técnicas">
          Lenguajes, frameworks y herramientas con los que trabajo a diario.
        </SectionHeading>

        <dl className="mt-12 border-t border-line sm:mt-14">
          {skillGroups.map((g, i) => (
            <Reveal
              key={g.title}
              delay={i * 0.03}
              className="grid gap-4 border-b border-line py-6 sm:grid-cols-12 sm:items-center sm:gap-8 sm:py-7"
            >
              <dt className="font-display text-lg font-semibold tracking-[-0.01em] text-ink sm:col-span-3">{g.title}</dt>
              <dd className="sm:col-span-9">
                <ul className="flex flex-wrap gap-2 sm:gap-2.5">
                  {g.items.map((s) => (
                    <li
                      key={s.name}
                      className="brand-trigger inline-flex h-10 items-center gap-2.5 rounded-full border border-line-strong bg-bg px-3.5 text-[15px] text-ink transition-[border-color] duration-200 hover:border-ink/30 sm:px-4"
                    >
                      {s.icon && <BrandIcon name={s.icon} className="size-4 text-muted" />}
                      {s.name}
                    </li>
                  ))}
                </ul>
              </dd>
            </Reveal>
          ))}
        </dl>

        <div className="mt-20 sm:mt-24">
          <Reveal className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
            <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-[1.75rem]">
              Licencias y certificaciones
            </h3>
            <p className="text-sm text-muted">Cisco · IBM</p>
          </Reveal>
          <ul className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((c) => (
              <li key={c.name} className="flex items-start gap-3.5 bg-bg p-5 sm:p-6">
                <BadgeCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-accent" strokeWidth={1.8} />
                <div className="min-w-0">
                  <p className="font-medium leading-snug text-ink">{c.name}</p>
                  {(c.issuer || c.date) && (
                    <p className="mt-1 text-sm text-muted">
                      {c.issuer}
                      {c.issuer && c.date && " · "}
                      {c.date && <span className="tabular-nums">{c.date}</span>}
                    </p>
                  )}
                </div>
              </li>
            ))}
            {/* Completa la última fila para que la cuadrícula quede limpia */}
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
