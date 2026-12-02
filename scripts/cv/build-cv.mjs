/**
 * Genera el CV en PDF (español e inglés) en public/cv/.
 * Uso: npm run cv   (requiere Google Chrome; ruta configurable con CHROME_PATH)
 * Los datos son los mismos del portafolio y de LinkedIn. Edita `cv` abajo para actualizarlos.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "../..");
const outDir = join(root, "public", "cv");
mkdirSync(outDir, { recursive: true });

const contact = {
  email: "iancastillogazel@gmail.com",
  linkedin: "linkedin.com/in/iancastillogazel",
  github: "github.com/Castillo2308",
  web: "iancastillogazel-dev.vercel.app",
};

const cv = {
  es: {
    file: "Ian-Castillo-Gazel-CV-ES.pdf",
    lang: "es",
    title: "Desarrollador Full Stack",
    tagline: "IA aplicada · Automatización · Backend · Bases de datos · Ciberseguridad",
    location: "San José, Costa Rica",
    h: {
      profile: "Perfil",
      experience: "Experiencia",
      projects: "Proyectos destacados",
      education: "Formación",
      certs: "Certificaciones",
      skills: "Habilidades técnicas",
      languages: "Idiomas",
    },
    profile:
      "Desarrollador full stack que construye aplicaciones y sitios web completos: interfaz, API, base de datos y despliegue. Autodidacta y en formación constante, con experiencia en proyectos reales para clientes de turismo, producción audiovisual y servicios, e integración de inteligencia artificial, automatización y seguridad desde el diseño.",
    jobs: [
      {
        role: "Desarrollador web",
        org: "Cucumelo Films · Práctica profesional",
        period: "oct. 2026 – actualidad",
        points: [
          "Rediseño visual completo de los sitios de Cucumelo Films, Kuna Yala Adventures y Shuttle Costa Rica.",
          "Backend en WordPress: plantillas y funciones del tema en PHP sobre MySQL; revisión y refuerzo de la seguridad de los sitios.",
          "Landing pages de campañas con 95–98 en PageSpeed móvil; inicio de Kuna Yala de 72 a 93 en PageSpeed móvil.",
        ],
      },
      {
        role: "Desarrollador Full Stack freelance",
        org: "Clientes independientes",
        period: "",
        points: ["EverPure Home Services: sitio para una empresa de limpieza residencial en Estados Unidos, con React y TypeScript."],
      },
    ],
    projects: [
      {
        name: "Comet — plataforma de seguridad ciudadana (PWA)",
        meta: "mar. – nov. 2025 · en equipo con la Municipalidad de Alajuelita",
        text: "Reportes de incidentes con imágenes, foro, eventos y rutas de bus, con panel municipal. React, TypeScript, Express, PostgreSQL, JWT, Helmet y moderación con Google Vision API.",
      },
      {
        name: "EcoTransCR — rediseño web",
        meta: "Transporte turístico, Guanacaste",
        text: "Rediseño de 119 páginas en WordPress sin cambiar textos y manteniendo la edición del cliente; prototipo previo en React.",
      },
      {
        name: "Tours Panama (Kuna Yates) — sitio web",
        meta: "Turismo, San Blas (Panamá)",
        text: "Sitio bilingüe con planificador de rutas en JavaScript que calcula millas, tiempo y precio estimado y envía la ruta por WhatsApp.",
      },
      {
        name: "MercadoLibre Clone — marketplace full stack",
        meta: "abr. – ago. 2026 · en equipo",
        text: "Next.js, TypeScript, PostgreSQL (Neon) y Prisma, autenticación JWT, Zustand y despliegue en Vercel.",
      },
      {
        name: "DineMaster — gestión de restaurantes",
        meta: "oct. – dic. 2025",
        text: "Reservas, comandas, punto de venta y cinco roles de usuario. FastAPI, PostgreSQL y React.",
      },
    ],
    education: [
      { title: "Ingeniería en Sistemas de Computación", org: "Universidad Fidélitas", period: "2027 – 2030 (ingreso previsto)" },
      { title: "Técnico medio en Desarrollo web", org: "CEDES Don Bosco", period: "2024 – 2026" },
    ],
    certs: [
      ["Web Development Fundamentals", "IBM", "mar. 2026"],
      ["Artificial Intelligence Fundamentals", "IBM", "feb. 2026"],
      ["Cloud Computing Fundamentals", "IBM", "feb. 2026"],
      ["CCNA: Switching, Routing, and Wireless Essentials", "Cisco", "dic. 2025"],
      ["Python Essentials 1 y 2", "Cisco", "oct. 2025"],
      ["CCNA: Introduction to Networks", "Cisco", "jul. 2025"],
      ["IT Essentials", "Cisco", "feb. 2025"],
      ["Network Technician Career Path", "Cisco", "nov. 2024"],
      ["Linux Essentials", "", ""],
    ],
    skills: [
      ["Lenguajes", "JavaScript, TypeScript, Python, PHP, SQL, HTML, CSS, Bash"],
      ["Frontend", "React, Next.js, Tailwind CSS, Vite"],
      ["Backend", "Node.js, Express, FastAPI, Prisma, APIs REST"],
      ["Bases de datos", "PostgreSQL, MySQL, SQL Server, MongoDB, Supabase"],
      ["IA y automatización", "Integración de LLM, agentes de IA, workflows, Google Vision API"],
      ["Cloud y DevOps", "Git, GitHub, Docker, Vercel, Cloudflare, AWS, Linux"],
      ["Redes y seguridad", "Cisco, TCP/IP, enrutamiento, redes inalámbricas, autenticación JWT, hardening"],
      ["CMS", "WordPress, SiteOrigin, Shopify, SEO técnico"],
    ],
    languages: "Español (nativo) · Inglés B2 (intermedio alto)",
  },
  en: {
    file: "Ian-Castillo-Gazel-CV-EN.pdf",
    lang: "en",
    title: "Full Stack Developer",
    tagline: "Applied AI · Automation · Backend · Databases · Cybersecurity",
    location: "San José, Costa Rica",
    h: {
      profile: "Profile",
      experience: "Experience",
      projects: "Selected projects",
      education: "Education",
      certs: "Certifications",
      skills: "Technical skills",
      languages: "Languages",
    },
    profile:
      "Full stack developer who builds complete web applications and websites: interface, API, database and deployment. Self-taught and always learning, with hands-on experience on real projects for tourism, video production and service businesses, and with artificial intelligence, automation and security built in from the design stage.",
    jobs: [
      {
        role: "Web Developer",
        org: "Cucumelo Films · Internship",
        period: "Oct 2026 – present",
        points: [
          "Complete visual redesign of the Cucumelo Films, Kuna Yala Adventures and Shuttle Costa Rica websites.",
          "WordPress backend: theme templates and functions in PHP on MySQL; reviewing and strengthening site security.",
          "Campaign landing pages at 95–98 mobile PageSpeed; Kuna Yala home page improved from 72 to 93 on mobile.",
        ],
      },
      {
        role: "Freelance Full Stack Developer",
        org: "Independent clients",
        period: "",
        points: ["EverPure Home Services: website for a residential cleaning company in the United States, built with React and TypeScript."],
      },
    ],
    projects: [
      {
        name: "Comet — civic safety platform (PWA)",
        meta: "Mar – Nov 2025 · team project with the Municipality of Alajuelita",
        text: "Incident reports with photos, forum, events and bus routes, plus a municipal dashboard. React, TypeScript, Express, PostgreSQL, JWT, Helmet and Google Vision API moderation.",
      },
      {
        name: "EcoTransCR — website redesign",
        meta: "Tourism transportation, Guanacaste",
        text: "Redesign of 119 WordPress pages without changing any copy and keeping client editing intact; React prototype first.",
      },
      {
        name: "Tours Panama (Kuna Yates) — website",
        meta: "Tourism, San Blas (Panama)",
        text: "Bilingual site with a JavaScript route planner that estimates miles, time and price and sends the route over WhatsApp.",
      },
      {
        name: "MercadoLibre Clone — full stack marketplace",
        meta: "Apr – Aug 2026 · team project",
        text: "Next.js, TypeScript, PostgreSQL (Neon) and Prisma, JWT authentication, Zustand and deployment on Vercel.",
      },
      {
        name: "DineMaster — restaurant management",
        meta: "Oct – Dec 2025",
        text: "Reservations, kitchen orders, point of sale and five user roles. FastAPI, PostgreSQL and React.",
      },
    ],
    education: [
      { title: "Computer Systems Engineering", org: "Universidad Fidélitas", period: "2027 – 2030 (planned start)" },
      { title: "Web Development Technician", org: "CEDES Don Bosco", period: "2024 – 2026" },
    ],
    certs: [
      ["Web Development Fundamentals", "IBM", "Mar 2026"],
      ["Artificial Intelligence Fundamentals", "IBM", "Feb 2026"],
      ["Cloud Computing Fundamentals", "IBM", "Feb 2026"],
      ["CCNA: Switching, Routing, and Wireless Essentials", "Cisco", "Dec 2025"],
      ["Python Essentials 1 and 2", "Cisco", "Oct 2025"],
      ["CCNA: Introduction to Networks", "Cisco", "Jul 2025"],
      ["IT Essentials", "Cisco", "Feb 2025"],
      ["Network Technician Career Path", "Cisco", "Nov 2024"],
      ["Linux Essentials", "", ""],
    ],
    skills: [
      ["Languages", "JavaScript, TypeScript, Python, PHP, SQL, HTML, CSS, Bash"],
      ["Frontend", "React, Next.js, Tailwind CSS, Vite"],
      ["Backend", "Node.js, Express, FastAPI, Prisma, REST APIs"],
      ["Databases", "PostgreSQL, MySQL, SQL Server, MongoDB, Supabase"],
      ["AI and automation", "LLM integration, AI agents, workflows, Google Vision API"],
      ["Cloud and DevOps", "Git, GitHub, Docker, Vercel, Cloudflare, AWS, Linux"],
      ["Networking and security", "Cisco, TCP/IP, routing, wireless networks, JWT authentication, hardening"],
      ["CMS", "WordPress, SiteOrigin, Shopify, technical SEO"],
    ],
    languages: "Spanish (native) · English B2 (upper-intermediate)",
  },
};

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function html(d) {
  return `<!doctype html><html lang="${d.lang}"><head><meta charset="utf-8"><title>Ian Castillo Gazel — CV</title>
<style>
@page { size: A4; margin: 10mm 13mm; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: "Segoe UI", Inter, Arial, sans-serif; color: #0b1220; font-size: 9pt; line-height: 1.38; }
a { color: inherit; text-decoration: none; }
header { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2px solid #0284c7; padding-bottom: 9pt; }
h1 { font-size: 21pt; letter-spacing: -0.5pt; line-height: 1.05; }
.role { font-size: 12pt; color: #0369a1; font-weight: 600; margin-top: 2pt; }
.tag { color: #475569; font-size: 9pt; margin-top: 3pt; }
.contact { text-align: right; font-size: 8.6pt; color: #334155; line-height: 1.6; }
h2 { font-size: 9.4pt; text-transform: uppercase; letter-spacing: 1.2pt; color: #0369a1; margin: 8pt 0 3.5pt; }
.item { margin-bottom: 5pt; break-inside: avoid; }
.row { display: flex; justify-content: space-between; gap: 10pt; }
.t { font-weight: 700; }
.m { color: #475569; font-size: 8.8pt; white-space: nowrap; }
.sub { color: #334155; font-size: 9pt; }
ul { padding-left: 12pt; margin-top: 2pt; }
li { margin-bottom: 1pt; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1pt 16pt; }
.skills div { margin-bottom: 2pt; }
.skills b { font-weight: 600; }
p { margin-top: 1pt; }
</style></head><body>
<header>
  <div>
    <h1>Ian Castillo Gazel</h1>
    <div class="role">${esc(d.title)}</div>
    <div class="tag">${esc(d.tagline)}</div>
  </div>
  <div class="contact">
    ${esc(d.location)}<br>
    <a href="mailto:${contact.email}">${contact.email}</a><br>
    <a href="https://www.${contact.linkedin}">${contact.linkedin}</a><br>
    <a href="https://${contact.github}">${contact.github}</a><br>
    <a href="https://${contact.web}">${contact.web}</a>
  </div>
</header>

<h2>${d.h.profile}</h2>
<p>${esc(d.profile)}</p>

<h2>${d.h.experience}</h2>
${d.jobs
  .map(
    (j) => `<div class="item"><div class="row"><span><span class="t">${esc(j.role)}</span> · <span class="sub">${esc(j.org)}</span></span><span class="m">${esc(j.period)}</span></div>
<ul>${j.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div>`,
  )
  .join("")}

<h2>${d.h.projects}</h2>
${d.projects
  .map((p) => `<div class="item"><div class="row"><span class="t">${esc(p.name)}</span><span class="m">${esc(p.meta)}</span></div><p>${esc(p.text)}</p></div>`)
  .join("")}

<h2>${d.h.skills}</h2>
<div class="grid skills">${d.skills.map(([k, v]) => `<div><b>${esc(k)}:</b> ${esc(v)}</div>`).join("")}</div>

<h2>${d.h.education}</h2>
${d.education
  .map((e) => `<div class="item"><div class="row"><span><span class="t">${esc(e.title)}</span> · <span class="sub">${esc(e.org)}</span></span><span class="m">${esc(e.period)}</span></div></div>`)
  .join("")}

<h2>${d.h.certs}</h2>
<div class="grid">${d.certs.map(([n, i, dt]) => `<div>${esc(n)}${i ? ` <span class="m">· ${esc(i)}${dt ? `, ${esc(dt)}` : ""}</span>` : ""}</div>`).join("")}</div>

<h2>${d.h.languages}</h2>
<p>${esc(d.languages)}</p>
</body></html>`;
}

const chrome =
  process.env.CHROME_PATH ??
  ["C:/Program Files/Google/Chrome/Application/chrome.exe", "/usr/bin/google-chrome", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"].find(
    (p) => existsSync(p),
  );
if (!chrome) throw new Error("Chrome not found. Set CHROME_PATH.");

for (const d of Object.values(cv)) {
  const tmp = join(tmpdir(), `cv-${d.lang}.html`);
  writeFileSync(tmp, html(d), "utf8");
  const out = join(outDir, d.file);
  execFileSync(chrome, [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    `--print-to-pdf=${out}`,
    pathToFileURL(tmp).href,
  ]);
  console.log("✓", out);
}
