/**
 * Genera el CV en PDF (español e inglés) en public/cv/.
 * Uso: npm run cv   (requiere Google Chrome; ruta configurable con CHROME_PATH)
 * Diseño clásico: nombre centrado, secciones en mayúsculas con línea y fechas a la derecha.
 * Edita `cv` abajo para actualizar el contenido.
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
  location: "San José, Costa Rica",
  email: "iancastillogazel@gmail.com",
  phone: "(506) 6377 7793",
  github: "https://github.com/Castillo2308",
  linkedin: "https://www.linkedin.com/in/iancastillogazel",
  portfolio: "https://iancastillogazel-dev.vercel.app",
};

const cv = {
  es: {
    file: "Ian-Castillo-Gazel-CV-ES.pdf",
    lang: "es",
    name: "IAN CASTILLO GAZEL",
    title: "DESARROLLADOR WEB FULL STACK",
    links: { github: "GitHub", linkedin: "LinkedIn", portfolio: "Portafolio" },
    h: {
      education: "Formación académica",
      experience: "Experiencia profesional",
      projects: "Proyectos destacados",
      skills: "Habilidades técnicas",
      certs: "Certificaciones",
      soft: "Habilidades blandas",
      languages: "Idiomas",
    },
    profile:
      "Desarrollador full stack y técnico medio en Desarrollo Web (CEDES Don Bosco), con ingreso a Ingeniería en Sistemas de Computación en la Universidad Fidélitas en enero de 2027. Desarrollo aplicaciones web con React, Next.js, Node.js, Python (FastAPI), PHP y Java (Spring Boot), trabajo con bases de datos SQL y NoSQL y completé una práctica profesional supervisada rediseñando y manteniendo sitios en producción con PHP y MySQL. Busco una oportunidad como desarrollador junior o pasante para aportar valor técnico y seguir creciendo profesionalmente.",
    education: [
      {
        org: "Universidad Fidélitas, San José",
        date: "Ingreso: enero 2027",
        lines: ["Ingeniería en Sistemas de Computación"],
      },
      {
        org: "CEDES Don Bosco, San José",
        date: "2021 – dic. 2026",
        lines: ["Título de Técnico Medio en Desarrollo Web (Educación Técnica, III y IV ciclo)"],
      },
    ],
    experience: [
      {
        org: "Cucumelo Films, San José",
        role: "Desarrollador Web — Práctica profesional supervisada",
        date: "oct. – nov. 2026",
        points: [
          "Rediseño visual completo de los sitios de Cucumelo Films, Kuna Yala Adventures y Shuttle Costa Rica en WordPress con SiteOrigin, HTML, CSS y JavaScript personalizados.",
          "Desarrollo de plantillas y funciones del tema en PHP sobre MySQL; revisión y refuerzo de la seguridad de los sitios.",
          "Rendimiento y SEO: landing pages con 95–98 en PageSpeed móvil; inicio de Kuna Yala de 72 a 93.",
        ],
      },
      {
        org: "Desarrollo freelance",
        role: "Desarrollador Full Stack",
        date: "2026",
        points: ["EverPure Home Services (EE. UU.): sitio web para una empresa de limpieza residencial, con React, TypeScript y Vite."],
      },
    ],
    projects: [
      {
        name: "COMET — PWA de seguridad ciudadana (Expotec 2025, CEDES Don Bosco)",
        link: "cometorg.vercel.app",
        date: "feb. – nov. 2025",
        points: [
          "PWA en equipo para Alajuelita: reportes de incidentes, foro, buses en tiempo real, alertas municipales y chatbot.",
          "React, TypeScript, Express, PostgreSQL y MongoDB; JWT y Helmet; moderación con Google Cloud Vision y Perspective API.",
        ],
      },
      {
        name: "EcoTransCR — Rediseño web de transporte turístico",
        link: "g-noma.com/ecotranscr",
        date: "2026",
        points: [
          "Rediseño de 119 páginas en WordPress sin cambiar textos y manteniendo la edición del cliente; prototipo en React.",
        ],
      },
      {
        name: "MercadoLibre Clone — Marketplace full stack",
        link: "mercado-libre-ashen.vercel.app",
        date: "2026",
        points: [
          "Next.js con búsqueda, carrito, mensajería, pedidos, verificación de correo y login en dos pasos (Prisma, PostgreSQL).",
        ],
      },
      {
        name: "DineMaster — Sistema de gestión de restaurantes",
        link: "github.com/Castillo2308",
        date: "2025",
        points: [
          "API REST con FastAPI, SQLAlchemy y PostgreSQL, JWT por roles y panel en React para una cadena de restaurantes.",
        ],
      },
    ],
    skills: [
      ["Lenguajes", "JavaScript (ES6+), TypeScript, Python, PHP, Java, SQL, HTML5, CSS3"],
      ["Frontend", "React, Next.js, Tailwind CSS, Bootstrap"],
      ["Backend", "Node.js, Express, FastAPI, Spring Boot, APIs REST, autenticación JWT"],
      ["Bases de datos", "MySQL, PostgreSQL, MongoDB, SQL Server, Supabase"],
      ["Herramientas", "Git, GitHub, GitHub Actions, Docker, Vercel, Linux, WordPress, VS Code"],
      ["IA y buenas prácticas", "Integración de LLM, agentes de IA, Google Cloud Vision; POO, MVC, Clean Code"],
    ],
    certs: [
      "Cisco: CCNA Introduction to Networks; CCNA Switching, Routing and Wireless Essentials; IT Essentials; Networking Essentials; Network Technician Career Path; Python Essentials 1 y 2; Linux Essentials.",
      "IBM: Web Development Fundamentals; Cloud Computing Fundamentals; Artificial Intelligence Fundamentals.",
    ],
    soft: "Resolución de problemas, pensamiento analítico, trabajo en equipo, gestión del tiempo, adaptabilidad tecnológica y aprendizaje autodidacta.",
    languages: ["Español (nativo)", "Inglés B2 (intermedio alto)"],
  },
  en: {
    file: "Ian-Castillo-Gazel-CV-EN.pdf",
    lang: "en",
    name: "IAN CASTILLO GAZEL",
    title: "FULL STACK WEB DEVELOPER",
    links: { github: "GitHub", linkedin: "LinkedIn", portfolio: "Portfolio" },
    h: {
      education: "Education",
      experience: "Professional experience",
      projects: "Featured projects",
      skills: "Technical skills",
      certs: "Certifications",
      soft: "Soft skills",
      languages: "Languages",
    },
    profile:
      "Full stack developer and Intermediate Technician in Web Development (CEDES Don Bosco), starting a Computer Systems Engineering degree at Universidad Fidélitas in January 2027. I build web applications with React, Next.js, Node.js, Python (FastAPI), PHP and Java (Spring Boot), work with SQL and NoSQL databases, and completed a supervised practicum redesigning and maintaining production websites in PHP and MySQL. Looking for a junior developer or internship role where I can add technical value and keep growing professionally.",
    education: [
      {
        org: "Universidad Fidélitas, San José",
        date: "Starting Jan 2027",
        lines: ["B.S. Computer Systems Engineering (Ingeniería en Sistemas de Computación)"],
      },
      {
        org: "CEDES Don Bosco Technical College, San José",
        date: "2021 – Dec 2026",
        lines: ["Technical High School Diploma — Intermediate Technician in Web Development"],
      },
    ],
    experience: [
      {
        org: "Cucumelo Films, San José",
        role: "Web Developer Intern — Supervised Practicum",
        date: "Oct – Nov 2026",
        points: [
          "Fully redesigned the Cucumelo Films, Kuna Yala Adventures and Shuttle Costa Rica websites on WordPress with SiteOrigin and custom HTML, CSS and JavaScript.",
          "Developed WordPress theme templates and functions in PHP on MySQL; reviewed and hardened the security of the sites.",
          "Performance and SEO: landing pages at 95–98 mobile PageSpeed; Kuna Yala home page from 72 to 93.",
        ],
      },
      {
        org: "Freelance",
        role: "Full Stack Developer",
        date: "2026",
        points: ["EverPure Home Services (USA): website for a residential cleaning company, built with React, TypeScript and Vite."],
      },
    ],
    projects: [
      {
        name: "COMET — Civic safety PWA (Expotec 2025, CEDES Don Bosco)",
        link: "cometorg.vercel.app",
        date: "Feb – Nov 2025",
        points: [
          "Team-built PWA for Alajuelita: incident reports, forum, real-time bus tracking, municipal alerts and a chatbot.",
          "React, TypeScript, Express, PostgreSQL and MongoDB; JWT and Helmet; moderation with Google Cloud Vision and Perspective API.",
        ],
      },
      {
        name: "EcoTransCR — Tourism transportation website redesign",
        link: "g-noma.com/ecotranscr",
        date: "2026",
        points: [
          "Redesigned 119 WordPress pages without changing any copy while keeping client editing intact; React prototype first.",
        ],
      },
      {
        name: "MercadoLibre Clone — Full-stack marketplace",
        link: "mercado-libre-ashen.vercel.app",
        date: "2026",
        points: [
          "Next.js with search, cart, messaging, orders, email verification and two-factor login (Prisma, PostgreSQL).",
        ],
      },
      {
        name: "DineMaster — Restaurant management system",
        link: "github.com/Castillo2308",
        date: "2025",
        points: [
          "FastAPI, SQLAlchemy and PostgreSQL REST API, role-based JWT and a React dashboard for a restaurant chain.",
        ],
      },
    ],
    skills: [
      ["Languages", "JavaScript (ES6+), TypeScript, Python, PHP, Java, SQL, HTML5, CSS3"],
      ["Front end", "React, Next.js, Tailwind CSS, Bootstrap"],
      ["Back end", "Node.js, Express, FastAPI, Spring Boot, REST APIs, JWT authentication"],
      ["Databases", "MySQL, PostgreSQL, MongoDB, SQL Server, Supabase"],
      ["Tools", "Git, GitHub, GitHub Actions, Docker, Vercel, Linux, WordPress, VS Code"],
      ["AI and practices", "LLM integration, AI agents, Google Cloud Vision; OOP, MVC, Clean Code"],
    ],
    certs: [
      "Cisco: CCNA Introduction to Networks; CCNA Switching, Routing and Wireless Essentials; IT Essentials; Networking Essentials; Network Technician Career Path; Python Essentials 1 & 2; Linux Essentials.",
      "IBM: Web Development Fundamentals; Cloud Computing Fundamentals; Artificial Intelligence Fundamentals.",
    ],
    soft: "Problem solving, analytical thinking, teamwork, time management, technological adaptability and self-directed learning.",
    languages: ["Spanish (native)", "English B2 (upper-intermediate)"],
  },
};

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const host = (u) => u.replace(/^https?:\/\/(www\.)?/, "");

function section(title, body) {
  return `<section><h2>${esc(title)}</h2>${body}</section>`;
}

function html(d) {
  return `<!doctype html><html lang="${d.lang}"><head><meta charset="utf-8"><title>Ian Castillo Gazel — CV</title>
<style>
@page { size: Letter; margin: 10mm 14mm 9mm; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: "Segoe UI", "Helvetica Neue", Arial, sans-serif; color: #111; font-size: 9pt; line-height: 1.32; }
a { color: inherit; text-decoration: none; }
header { position: relative; text-align: center; }
h1 { font-size: 25pt; font-weight: 800; letter-spacing: 0.6pt; line-height: 1.05; }
.title { font-size: 12.5pt; font-weight: 700; letter-spacing: 0.8pt; margin-top: 3pt; }
.links { position: absolute; right: 0; bottom: 1pt; text-align: right; font-size: 8.8pt; line-height: 1.5; }
.links a { text-decoration: underline; }
.rule { border-top: 1.2pt solid #111; margin-top: 7pt; }
.contact { text-align: center; font-size: 9pt; padding: 5pt 0; border-bottom: 1.2pt solid #111; }
.profile { text-align: justify; margin-top: 7pt; }
h2 { font-size: 10.2pt; font-weight: 700; text-transform: uppercase; letter-spacing: 0.4pt; border-bottom: 1pt solid #111; padding-bottom: 2pt; margin: 8pt 0 4pt; }
.item { margin-bottom: 4pt; break-inside: avoid; }
.row { display: flex; justify-content: space-between; align-items: baseline; gap: 12pt; }
.org { font-weight: 700; }
.date { font-weight: 700; white-space: nowrap; font-size: 9pt; }
.role { font-style: italic; }
.link { font-weight: 400; color: #333; }
ul { padding-left: 13pt; margin-top: 1.5pt; }
li { margin-bottom: 1pt; }
.skills { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5pt 18pt; }
.skills b, .certs b { font-weight: 700; }
.inline { display: flex; gap: 22pt; }
</style></head><body>
<header>
  <h1>${esc(d.name)}</h1>
  <div class="title">${esc(d.title)}</div>
  <div class="links">
    <a href="${contact.github}">${d.links.github}</a><br>
    <a href="${contact.linkedin}">${d.links.linkedin}</a><br>
    <a href="${contact.portfolio}">${d.links.portfolio}</a>
  </div>
</header>
<div class="rule"></div>
<div class="contact">${esc(contact.location)} | <a href="mailto:${contact.email}">${contact.email}</a> | ${esc(contact.phone)} | <a href="${contact.portfolio}">${host(contact.portfolio)}</a></div>

<p class="profile">${esc(d.profile)}</p>

${section(
  d.h.education,
  d.education
    .map(
      (e) => `<div class="item"><div class="row"><span class="org">${esc(e.org)}</span><span class="date">${esc(e.date)}</span></div>
${e.lines.map((l) => `<div class="role">${esc(l)}</div>`).join("")}</div>`,
    )
    .join(""),
)}

${section(
  d.h.experience,
  d.experience
    .map(
      (x) => `<div class="item"><div class="row"><span class="org">${esc(x.org)}</span><span class="date">${esc(x.date)}</span></div>
<div class="role">${esc(x.role)}</div><ul>${x.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div>`,
    )
    .join(""),
)}

${section(
  d.h.projects,
  d.projects
    .map(
      (p) => `<div class="item"><div class="row"><span><span class="org">${esc(p.name)}</span> · <a class="link" href="https://${p.link}">${esc(p.link)}</a></span><span class="date">${esc(p.date)}</span></div>
<ul>${p.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`,
    )
    .join(""),
)}

${section(d.h.skills, `<div class="skills">${d.skills.map(([k, v]) => `<div><b>${esc(k)}:</b> ${esc(v)}</div>`).join("")}</div>`)}

${section(d.h.certs, `<div class="certs">${d.certs.map((c) => { const [k, ...r] = c.split(": "); return `<div><b>${esc(k)}:</b> ${esc(r.join(": "))}</div>`; }).join("")}</div>`)}

<div class="inline">
  <div style="flex:1.6">${section(d.h.soft, `<p>${esc(d.soft)}</p>`)}</div>
  <div style="flex:1">${section(d.h.languages, `<p>${d.languages.map(esc).join(" · ")}</p>`)}</div>
</div>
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
  execFileSync(chrome, ["--headless=new", "--disable-gpu", "--no-pdf-header-footer", `--print-to-pdf=${out}`, pathToFileURL(tmp).href], {
    stdio: "ignore",
  });
  console.log("✓", out);
}
