/**
 * Datos personales y enlaces. Todas las secciones leen de este archivo.
 * Deja una URL vacía ("") para ocultar ese enlace en todo el sitio.
 */
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : undefined;

export const site = {
  name: "Ian Castillo Gazel",
  role: "Desarrollador Full Stack",
  /** Posicionamiento profesional (titular de LinkedIn). */
  headline: "Desarrollador Full Stack | Ciberseguridad · Bases de datos · IT · Inteligencia artificial",
  specialties: ["Ciberseguridad", "Bases de datos", "IT", "Inteligencia artificial"],
  city: "San José",
  country: "Costa Rica",
  email: "ianadriano23@gmail.com",
  /** URL pública para SEO (canonical, Open Graph, sitemap). Define NEXT_PUBLIC_SITE_URL al publicar. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? vercelUrl ?? "http://localhost:3000").replace(/\/$/, ""),
  github: "https://github.com/Castillo2308",
  githubHandle: "Castillo2308",
  linkedin: "https://www.linkedin.com/in/iancastillogazel",
  linkedinHandle: "iancastillogazel",
  available: true,
  intro:
    "Desarrollo sitios y aplicaciones web de principio a fin con React, Next.js, PHP y Node.js, sobre bases de datos SQL y con la seguridad presente desde el primer día.",
  seoTitle: "Ian Castillo Gazel | Desarrollador Full Stack en Costa Rica",
  seoDescription:
    "Portafolio de Ian Castillo Gazel, desarrollador full stack en San José, Costa Rica. Desarrollo web y de aplicaciones con React, Next.js, PHP y Node.js, bases de datos, ciberseguridad e inteligencia artificial.",
} as const;

export const nav = [
  { id: "inicio", label: "Inicio" },
  { id: "sobre-mi", label: "Sobre mí" },
  { id: "proyectos", label: "Proyectos" },
  { id: "experiencia", label: "Experiencia" },
  { id: "habilidades", label: "Habilidades" },
  { id: "contacto", label: "Contacto" },
] as const;

export type SectionId = (typeof nav)[number]["id"];
