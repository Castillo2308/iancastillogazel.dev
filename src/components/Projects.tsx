import { ArrowUpRight } from "lucide-react";
import { projectBase, type Content } from "@/content";
import { BrandIcon } from "./icons";
import { Reveal, SectionHeading } from "./Reveal";
import { ProjectVisual } from "./ProjectVisual";
import { CaseStudy } from "./CaseStudy";
import { TrackedLink } from "./TrackedLink";

type Base = (typeof projectBase)[number];

export function Projects({ c }: { c: Content }) {
  return (
    <section id="projects" aria-labelledby="projects-title" className="section-surface border-t border-line py-24 sm:py-32 lg:py-36">
      <div className="container-x">
        <SectionHeading label={c.projects.label} id="projects-title" title={c.projects.title}>
          {c.projects.intro}
        </SectionHeading>

        <ol className="mt-16 space-y-24 sm:mt-20 sm:space-y-32">
          {projectBase.map((p, i) => (
            <ProjectRow key={p.slug} base={p} index={i} c={c} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function ProjectRow({ base: p, index, c }: { base: Base; index: number; c: Content }) {
  const t = c.projects.items[p.slug];
  const flip = index % 2 === 1;
  const num = String(index + 1).padStart(2, "0");
  const github = "github" in p ? p.github : undefined;
  const label = github ? c.projects.demo : c.projects.view;

  return (
    <li>
      <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-14">
      <div className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
        <ProjectVisual name={p.name} url={p.url} image={p.image} alt={t.imageAlt} cta={label} newTab={c.ui.newTab} />
      </div>

      <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
        <Reveal y={16}>
          <div className="flex items-center gap-3 text-sm">
            <span className="font-display font-semibold tabular-nums text-accent">{num}</span>
            <span aria-hidden className="h-px w-6 bg-line-strong" />
            <span className="text-muted">{t.category}</span>
          </div>
          <h3 className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.02] tracking-[-0.035em] text-ink">
            {p.name}
          </h3>
          {t.client && t.client !== p.name && <p className="mt-2 text-[15px] font-medium text-ink-soft">{t.client}</p>}
        </Reveal>
        <Reveal delay={0.08} y={16}>
          <p className="mt-5 text-[1.0625rem] leading-[1.75] text-muted">{t.description}</p>
          <ul className="mt-6 space-y-2.5">
            {t.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-[15px] leading-relaxed text-ink-soft">
                <span aria-hidden className="mt-[0.72em] h-px w-3 shrink-0 bg-accent-bright" />
                {h}
              </li>
            ))}
          </ul>
          <ul aria-label={c.projects.techLabel} className="mt-7 flex flex-wrap gap-2">
            {p.tech.map((tech) => (
              <li key={tech} className="rounded-full border border-line-strong bg-bg/60 px-3 py-1 text-[13px] text-ink-soft">
                {tech}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <TrackedLink
              event="project_visit"
              data={{ project: p.slug }}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="press group inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-bg transition-[background-color,color,box-shadow] duration-200 hover:bg-accent-bright hover:text-accent-ink hover:shadow-[0_8px_24px_-10px_rgb(56_189_248/0.7)]"
            >
              {label}
              <span className="sr-only">
                {" "}
                · {p.name} ({c.ui.newTab})
              </span>
              <ArrowUpRight
                aria-hidden
                className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </TrackedLink>
            {github && (
              <TrackedLink
                event="project_code"
                data={{ project: p.slug }}
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="press inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-sm font-medium text-ink transition-colors duration-200 hover:border-ink/40 hover:bg-ink/[0.04]"
              >
                <BrandIcon name="github" className="size-4" />
                {c.projects.repo}
                <span className="sr-only">
                  {" "}
                  · GitHub {p.name} ({c.ui.newTab})
                </span>
              </TrackedLink>
            )}
          </div>
          {t.note && <p className="mt-4 text-[13px] text-muted">{t.note}</p>}
        </Reveal>
      </div>
      </div>
      <CaseStudy
        slug={p.slug}
        study={t.caseStudy}
        labels={c.projects.caseLabels}
        open={c.projects.caseOpen}
        close={c.projects.caseClose}
      />
    </li>
  );
}

