/**
 * Datos que no cambian entre idiomas: enlaces, imágenes, tecnologías.
 * Los textos traducibles están en es.ts y en.ts.
 */
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : undefined;

export const profile = {
  name: "Ian Castillo Gazel",
  email: "iancastillogazel@gmail.com",
  github: "https://github.com/Castillo2308",
  githubHandle: "Castillo2308",
  linkedin: "https://www.linkedin.com/in/iancastillogazel",
  linkedinHandle: "iancastillogazel",
  available: true,
  /** URL pública para SEO. Define NEXT_PUBLIC_SITE_URL al tener dominio propio. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? vercelUrl ?? "http://localhost:3000").replace(/\/$/, ""),
  portrait: "/images/ian-castillo-gazel-desarrollador-full-stack.webp",
  cv: {
    es: "/cv/Ian-Castillo-Gazel-CV-ES.pdf",
    en: "/cv/Ian-Castillo-Gazel-CV-EN.pdf",
  },
} as const;

/** Identificadores de sección (iguales en ambos idiomas para que los enlaces funcionen siempre). */
export const sectionIds = ["home", "about", "projects", "experience", "skills", "contact"] as const;
export type SectionId = (typeof sectionIds)[number];

/** Proyecto: campos compartidos. Los textos se completan en cada idioma por `slug`. */
export const projectBase = [
  {
    slug: "ecotranscr",
    name: "EcoTransCR",
    url: "https://www.g-noma.com/ecotranscr/",
    image: "/projects/ecotranscr-traslados-aeropuerto-liberia.webp",
    tech: ["WordPress", "SiteOrigin", "PHP", "JavaScript", "CSS"],
  },
  {
    slug: "tours-panama",
    name: "Tours Panama",
    url: "https://www.g-noma.com/kunayate/es/inicio-2",
    image: "/projects/tours-panama-kuna-yates-yates-privados-san-blas.webp",
    tech: ["WordPress", "SiteOrigin", "PHP", "JavaScript", "CSS", "Polylang"],
  },
  {
    slug: "comet",
    name: "Comet",
    url: "https://cometorg.vercel.app",
    github: "https://github.com/Castillo2308/Comet",
    image: "/projects/comet-pwa-seguridad-ciudadana.webp",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express", "PostgreSQL", "Google Vision API"],
  },
  {
    slug: "cucumelo-films",
    name: "Cucumelo Films",
    url: "https://cucumelofilms.com/",
    image: "/projects/cucumelo-films-productora-audiovisual.webp",
    tech: ["WordPress", "PHP", "MySQL", "SiteOrigin", "JavaScript", "CSS", "Yoast SEO"],
  },
  {
    slug: "everpure",
    name: "EverPure Home Services",
    url: "https://everpurehomeservices.com/",
    image: "/projects/everpure-home-services-limpieza-residencial.webp",
    tech: ["React", "TypeScript", "Vite", "React Router", "Cloudflare Pages"],
  },
] as const;

export type ProjectSlug = (typeof projectBase)[number]["slug"];

/** Certificaciones (fuente: LinkedIn). Los nombres oficiales no se traducen. */
export const certifications: { name: string; issuer?: string; date?: { es: string; en: string } }[] = [
  { name: "Web Development Fundamentals", issuer: "IBM", date: { es: "mar. 2026", en: "Mar 2026" } },
  { name: "Artificial Intelligence Fundamentals", issuer: "IBM", date: { es: "feb. 2026", en: "Feb 2026" } },
  { name: "Cloud Computing Fundamentals", issuer: "IBM", date: { es: "feb. 2026", en: "Feb 2026" } },
  { name: "CCNA: Switching, Routing, and Wireless Essentials", issuer: "Cisco", date: { es: "dic. 2025", en: "Dec 2025" } },
  { name: "Python Essentials 2", issuer: "Cisco", date: { es: "oct. 2025", en: "Oct 2025" } },
  { name: "Python Essentials 1", issuer: "Cisco", date: { es: "oct. 2025", en: "Oct 2025" } },
  { name: "CCNA: Introduction to Networks", issuer: "Cisco", date: { es: "jul. 2025", en: "Jul 2025" } },
  { name: "IT Essentials", issuer: "Cisco", date: { es: "feb. 2025", en: "Feb 2025" } },
  { name: "Network Technician Career Path", issuer: "Cisco", date: { es: "nov. 2024", en: "Nov 2024" } },
  { name: "Networking Essentials", issuer: "Cisco" },
  { name: "Linux Essentials", issuer: "Cisco" },
];
