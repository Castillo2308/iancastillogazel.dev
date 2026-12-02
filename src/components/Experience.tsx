import { GraduationCap } from "lucide-react";
import { education, experience } from "@/data/profile";
import { Reveal, SectionHeading } from "./Reveal";

export function Experience() {
  return (
    <section id="experiencia" aria-labelledby="experiencia-title" className="border-t border-line py-20 sm:py-28 lg:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeading label="Experiencia" id="experiencia-title" title="Trayectoria">
              Práctica profesional en desarrollo web, clientes propios y proyectos full stack de mi formación.
            </SectionHeading>

            <Reveal delay={0.08} className="mt-10 flex gap-4 border-t border-line pt-6">
              <GraduationCap className="mt-0.5 size-5 shrink-0 text-accent" strokeWidth={1.7} aria-hidden />
              <div>
                <h3 className="text-sm font-medium text-muted">Formación</h3>
                <p className="mt-1.5 font-medium text-ink">{education.degree}</p>
                <p className="mt-0.5 text-[15px] text-ink-soft">
                  {education.school} · <span className="tabular-nums">{education.period}</span>
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="relative lg:col-span-7 lg:col-start-6">
          <span aria-hidden className="absolute bottom-2 left-[5px] top-2 w-px bg-line-strong" />
          <ol>
          {experience.map((job, i) => (
            <Reveal as="li" key={job.role + job.org} delay={i * 0.05} className="relative pb-12 pl-9 last:pb-0 sm:pb-14 sm:pl-10">
              <span
                aria-hidden
                className={`absolute left-0 top-[9px] size-[11px] rounded-full border-2 border-accent-bright ${
                  i === 0 ? "bg-accent-bright" : "bg-bg"
                }`}
              />
              {(job.period || job.kind) && (
                <p className="mb-2 text-sm text-muted">
                  {job.period && <span className="tabular-nums">{job.period}</span>}
                  {job.period && job.kind && " · "}
                  {job.kind}
                </p>
              )}
              <h3 className="font-display text-[1.375rem] font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-2xl">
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
              <ul aria-label="Tecnologías" className="mt-5 flex flex-wrap gap-2">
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
      </div>
    </section>
  );
}
