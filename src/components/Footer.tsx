import { profile, sectionIds, type Content } from "@/content";
import { BrandIcon, LinkedInIcon, Logo } from "./icons";

export function Footer({ c }: { c: Content }) {
  const socials = [
    { label: "GitHub", href: profile.github, icon: <BrandIcon name="github" className="size-[18px]" />, color: "" },
    { label: "LinkedIn", href: profile.linkedin, icon: <LinkedInIcon className="size-[18px]" />, color: "text-[#0A66C2] dark:text-[#4A9AEA]" },
  ];

  return (
    <footer className="border-t border-line">
      <div className="container-x grid gap-8 py-10 sm:py-12 lg:grid-cols-[1fr_auto_auto] lg:items-center lg:gap-12">
        <div className="flex items-start gap-3">
          <Logo className="mt-0.5 h-6 w-8 shrink-0 text-accent-bright" />
          <p className="text-sm leading-relaxed text-muted">
            © {new Date().getFullYear()} {profile.name}.
            <br className="sm:hidden" /> {c.footer.rights}
          </p>
        </div>

        <nav aria-label={c.ui.footerNav}>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {sectionIds.slice(1).map((id) => (
              <li key={id}>
                <a href={`#${id}`} className="link-underline py-1 text-ink-soft hover:text-ink">
                  {c.nav[id]}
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
                aria-label={`${s.label} (${c.ui.newTab})`}
                className={`press grid size-11 place-items-center rounded-full border border-line-strong transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-accent-bright/60 ${s.color || "text-ink"}`}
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
