import { nav, site } from "@/data/site";
import { BrandIcon, LinkedInIcon, Logo } from "./icons";

export function Footer() {
  const socials = [
    { label: "GitHub", href: site.github, icon: <BrandIcon name="github" className="size-[18px]" /> },
    ...(site.linkedin ? [{ label: "LinkedIn", href: site.linkedin, icon: <LinkedInIcon className="size-[18px]" /> }] : []),
  ];

  return (
    <footer className="border-t border-line">
      <div className="container-x grid gap-8 py-10 sm:py-12 lg:grid-cols-[1fr_auto_auto] lg:items-center lg:gap-12">
        <div className="flex items-start gap-3">
          <Logo className="mt-0.5 h-6 w-8 shrink-0 text-accent-bright" />
          <p className="text-sm leading-relaxed text-muted">
            © {new Date().getFullYear()} {site.name}.
            <br className="sm:hidden" /> {site.role} en {site.city}, {site.country}.
          </p>
        </div>

        <nav aria-label="Secciones">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {nav.slice(1).map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="link-underline py-1 text-ink-soft hover:text-ink">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="flex items-center gap-2">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${s.label} (se abre en una pestaña nueva)`}
                className="press grid size-11 place-items-center rounded-full border border-line-strong text-ink-soft transition-colors hover:border-accent-bright/60 hover:text-accent"
              >
                {s.icon}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
