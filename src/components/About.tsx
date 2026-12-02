import type { Content } from "@/content";
import { GlyphIcon } from "./icons";
import { Reveal, SectionHeading, SplitHeading } from "./Reveal";

export function About({ c }: { c: Content }) {
  const a = c.about;
  const x = c.expertise;
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-line py-24 sm:py-32 lg:py-36">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <SectionHeading label={a.label} id="about-title" title={a.title} />
            <div className="mt-9 max-w-[64ch] space-y-5 text-[1.0625rem] leading-[1.8] text-ink-soft">
              {a.paragraphs.map((p, i) => (
                <Reveal as="p" key={i} delay={0.05 * i}>
                  {p}
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9 lg:pt-[5.5rem]">
            <dl className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface/40">
              {a.facts.map((f) => (
                <div key={f.label} className="grid gap-1 px-5 py-4 sm:px-6">
                  <dt className="text-xs font-medium uppercase tracking-[0.08em] text-muted">{f.label}</dt>
                  <dd className="font-display text-[1.05rem] font-semibold tracking-[-0.01em] text-ink">
                    {f.value}
                    {f.note && <span className="mt-0.5 block font-sans text-sm font-normal text-muted">{f.note}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Resultados medibles (datos verificados de cada proyecto) */}
        <div className="mt-20 sm:mt-24">
          <Reveal>
            <h3 className="text-sm font-medium text-muted">{a.statsTitle}</h3>
          </Reveal>
          <dl className="mt-5 grid overflow-hidden rounded-2xl border border-line sm:grid-cols-2 lg:grid-cols-4">
            {a.stats.map((st, i) => (
              <Reveal
                key={st.label}
                delay={0.06 * i}
                className={`flex flex-col gap-2 border-line p-6 sm:p-7 ${i > 0 ? "border-t sm:border-t-0" : ""} ${
                  i % 2 === 1 ? "sm:border-l" : ""
                } ${i >= 2 ? "sm:border-t lg:border-t-0" : ""} ${i > 0 ? "lg:border-l" : ""}`}
              >
                <dt className="order-2 text-[15px] leading-snug text-ink-soft">{st.label}</dt>
                <dd className="order-1 font-display text-[clamp(2rem,3.4vw,2.75rem)] font-bold leading-none tracking-[-0.04em] text-ink">
                  {st.value}
                </dd>
                <dd className="order-3 mt-auto pt-2 text-xs font-medium text-accent">{st.source}</dd>
              </Reveal>
            ))}
          </dl>
        </div>

        {/* Áreas de especialidad por nivel de profundidad */}
        <div className="mt-24 sm:mt-32">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <SplitHeading
              as="h3"
              text={x.title}
              className="font-display text-[clamp(1.75rem,3vw,2.4rem)] font-bold tracking-[-0.03em] text-ink"
            />
            <Reveal as="p" className="max-w-md text-[15px] text-muted">
              {x.intro}
            </Reveal>
          </div>

          <div className="mt-10 border-t border-line">
            {x.tiers.map((tier, ti) => (
              <div key={tier.name} className="grid gap-6 border-b border-line py-9 lg:grid-cols-12 lg:gap-10 lg:py-11">
                <Reveal className="lg:col-span-3">
                  <p className="font-display text-sm font-semibold tabular-nums text-accent">0{ti + 1}</p>
                  <h4 className="mt-2 font-display text-xl font-semibold tracking-[-0.02em] text-ink">{tier.name}</h4>
                  <p className="mt-1.5 max-w-[26ch] text-sm leading-relaxed text-muted">{tier.hint}</p>
                </Reveal>
                <ul className={`grid gap-4 sm:grid-cols-2 lg:col-span-9 ${tier.areas.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}>
                  {tier.areas.map((area, i) => (
                    <Reveal
                      as="li"
                      key={area.title}
                      delay={0.06 * i}
                      className="group relative flex flex-col rounded-2xl border border-line bg-bg p-5 transition-[border-color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-0.5 hover:border-accent-bright/40 hover:shadow-[0_14px_40px_-24px_rgb(56_189_248/0.45)] sm:p-6"
                    >
                      <span className="grid size-10 place-items-center rounded-xl border border-line bg-surface text-accent transition-colors duration-300 group-hover:border-accent-bright/40">
                        <GlyphIcon name={area.glyph} className="size-5" />
                      </span>
                      <h5 className="mt-5 font-display text-[1.08rem] font-semibold leading-snug tracking-[-0.015em] text-ink">
                        {area.title}
                      </h5>
                      <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{area.text}</p>
                      <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
                        {area.tags.map((t) => (
                          <li key={t} className="rounded-md bg-surface px-2 py-0.5 text-[12px] font-medium text-ink-soft">
                            {t}
                          </li>
                        ))}
                      </ul>
                    </Reveal>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
