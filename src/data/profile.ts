import type { LucideIcon } from "lucide-react";
import { BrainCircuit, Database, Layers, ShieldCheck } from "lucide-react";

export const focusAreas = [
  "Desarrollo full stack",
  "Desarrollo web",
  "Ciberseguridad",
  "Bases de datos",
  "Inteligencia artificial",
  "Desarrollo de software y automatización",
];

export const expertise: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: "Desarrollo Full Stack",
    text: "Interfaces en React y Next.js conectadas a APIs que diseño y mantengo yo mismo.",
    icon: Layers,
  },
  {
    title: "Bases de datos y backend",
    text: "APIs REST en Node.js, PHP y Python sobre PostgreSQL, MySQL, SQL Server, MongoDB y Supabase.",
    icon: Database,
  },
  {
    title: "Inteligencia artificial",
    text: "Funciones de IA dentro de productos reales, desde la moderación de contenido hasta asistentes y automatización.",
    icon: BrainCircuit,
  },
  {
    title: "Ciberseguridad",
    text: "Autenticación, APIs reforzadas y redes bien configuradas, con formación en Cisco CCNA.",
    icon: ShieldCheck,
  },
];

/** Grupos de habilidades. `icon` corresponde a una marca de components/icons.tsx; sin él se muestra solo el texto. */
export const skillGroups: { title: string; items: { name: string; icon?: string }[] }[] = [
  {
    title: "Frontend",
    items: [
      { name: "HTML", icon: "html" },
      { name: "CSS", icon: "css" },
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "Tailwind CSS", icon: "tailwind" },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "PHP", icon: "php" },
      { name: "Python", icon: "python" },
      { name: "Node.js", icon: "nodejs" },
      { name: "Express", icon: "express" },
      { name: "FastAPI", icon: "fastapi" },
      { name: "APIs REST" },
    ],
  },
  {
    title: "Bases de datos",
    items: [
      { name: "MySQL", icon: "mysql" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "SQL Server" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "Supabase", icon: "supabase" },
    ],
  },
  {
    title: "Herramientas",
    items: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Docker", icon: "docker" },
      { name: "WordPress", icon: "wordpress" },
      { name: "Linux", icon: "linux" },
      { name: "AWS" },
    ],
  },
  {
    title: "Redes y seguridad",
    items: [
      { name: "Cisco Networking", icon: "cisco" },
      { name: "TCP/IP" },
      { name: "Enrutamiento" },
      { name: "Redes inalámbricas" },
      { name: "Ciberseguridad" },
    ],
  },
  {
    title: "Inteligencia artificial",
    items: [{ name: "Integraciones con IA" }, { name: "Automatización" }, { name: "Desarrollo asistido por IA" }],
  },
];

/** Licencias y certificaciones (fuente: LinkedIn). `issuer` y `date` son opcionales. */
export const certifications: { name: string; issuer?: string; date?: string }[] = [
  { name: "Web Development Fundamentals", issuer: "IBM", date: "mar. 2026" },
  { name: "Artificial Intelligence Fundamentals", issuer: "IBM", date: "feb. 2026" },
  { name: "Cloud Computing Fundamentals", issuer: "IBM", date: "feb. 2026" },
  { name: "CCNA: Switching, Routing, and Wireless Essentials", issuer: "Cisco", date: "dic. 2025" },
  { name: "Python Essentials 2", issuer: "Cisco", date: "oct. 2025" },
  { name: "Python Essentials 1", issuer: "Cisco", date: "oct. 2025" },
  { name: "CCNA: Introduction to Networks", issuer: "Cisco", date: "jul. 2025" },
  { name: "IT Essentials", issuer: "Cisco", date: "feb. 2025" },
  { name: "Network Technician Career Path", issuer: "Cisco", date: "nov. 2024" },
  { name: "Linux Essentials" },
];

export const education = {
  school: "CEDES Don Bosco",
  degree: "Técnico medio en Desarrollo web",
  period: "2024 – 2026",
};

/** Experiencia (fuente: LinkedIn y proyectos verificados). `period` es opcional. */
export const experience: {
  role: string;
  org: string;
  kind?: string;
  period?: string;
  summary: string;
  points: string[];
  tags: string[];
}[] = [
  {
    role: "Desarrollador web",
    org: "Cucumelo Films",
    kind: "Práctica profesional",
    period: "oct. 2026 – actualidad",
    summary: "Frontend, backend y seguridad en sitios WordPress.",
    points: [
      "Rediseño visual completo del sitio de Cucumelo Films.",
      "Rediseño visual completo de los sitios de Kuna Yala y Shuttle Costa Rica.",
      "Backend en WordPress: plantillas y funciones del tema en PHP sobre MySQL.",
      "Revisión y refuerzo de la seguridad de los sitios.",
      "Maquetación con SiteOrigin, HTML, CSS personalizado y JavaScript.",
    ],
    tags: ["WordPress", "PHP", "MySQL", "HTML", "CSS", "JavaScript", "SiteOrigin"],
  },
  {
    role: "Desarrollador Full Stack freelance",
    org: "Clientes independientes",
    summary: "Sitios construidos de principio a fin para clientes propios, del diseño al despliegue.",
    points: ["EverPure Home Services: sitio para una empresa de limpieza residencial en Estados Unidos, con React y TypeScript."],
    tags: ["React", "TypeScript", "Vite"],
  },
  {
    role: "Proyectos full stack",
    org: "Formación y proyectos en equipo",
    period: "2025 – 2026",
    summary: "Aplicaciones completas desarrolladas durante mi formación, varias de ellas en equipo.",
    points: [
      "MercadoLibre Clone (abr. – ago. 2026): marketplace con Next.js, TypeScript, PostgreSQL y Prisma, autenticación JWT y despliegue en Vercel.",
      "DineMaster (oct. – dic. 2025): gestión de restaurantes con reservas, comandas, punto de venta y cinco roles; FastAPI, PostgreSQL y React.",
      "Comet (mar. – nov. 2025): plataforma de seguridad ciudadana con la Municipalidad de Alajuelita.",
    ],
    tags: ["Next.js", "React", "FastAPI", "Node.js", "PostgreSQL", "Prisma"],
  },
];
