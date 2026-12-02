import { expertise, focusAreas } from "@/data/profile";
import { site } from "@/data/site";
import { Reveal, SectionHeading } from "./Reveal";

export function About() {
  return (
    <section id="sobre-mi" aria-labelledby="sobre-mi-title" className="border-t border-line py-20 sm:py-28 lg:py-32">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <SectionHeading
              label="Sobre mí"
              id="sobre-mi-title"
              title="Construyo el producto completo, de la interfaz a la base de datos."
            />
            <Reveal delay={0.06} className="mt-8 max-w-[62ch] space-y-5 text-[1.0625rem] leading-[1.75] text-ink-soft">
              <p>
                Soy {site.name}, desarrollador full stack en {site.city}, {site.country}. Me formé como técnico medio en
                Desarrollo web en el CEDES Don Bosco y hoy desarrollo sitios y aplicaciones web para empresas de turismo,
                productoras audiovisuales y negocios de servicios.
              </p>
              <p>
                Trabajo el frontend con React y Next.js, las APIs con Node.js, PHP y Python, y bases de datos SQL y NoSQL.
                Mi formación en redes con Cisco me da una base sólida en ciberseguridad: autenticación, APIs reforzadas y
                buen manejo de los datos desde el inicio. También integro inteligencia artificial en funciones reales y
                automatizo las partes repetitivas del desarrollo.
              </p>
              <p>Me importa que los sitios carguen rápido, se lean bien en español e inglés y sean fáciles de mantener.</p>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9 lg:pt-[4.25rem]">
            <h3 className="text-sm font-medium text-muted">En qué trabajo</h3>
            <ul className="mt-4 border-t border-line">
              {focusAreas.map((f) => (
                <li
                  key={f}
                  className="flex items-center gap-3 border-b border-line py-3.5 font-display text-[1.0625rem] font-medium tracking-[-0.01em] text-ink sm:py-4 sm:text-lg"
                >
                  <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-accent-bright" />
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="mt-20 sm:mt-28">
          <Reveal>
            <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-[1.75rem]">
              Áreas de especialidad
            </h3>
          </Reveal>
          <ul className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {expertise.map((e, i) => {
              const Icon = e.icon;
              return (
                <Reveal as="li" key={e.title} delay={i * 0.05} className="group relative border-t border-line pt-7">
                  <Icon className="size-6 text-accent" strokeWidth={1.6} aria-hidden />
                  <h4 className="mt-6 font-display text-xl font-semibold tracking-[-0.015em] text-ink">{e.title}</h4>
                  <p className="mt-3 max-w-[36ch] text-[15px] leading-relaxed text-muted">{e.text}</p>
                  <span
                    aria-hidden
                    className="absolute -top-px left-0 h-[2px] w-full origin-left scale-x-0 bg-accent-bright transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-x-100"
                  />
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
