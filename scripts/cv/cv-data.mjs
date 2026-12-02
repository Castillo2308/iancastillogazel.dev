/**
 * Contenido del CV (español e inglés). Fuente única para el PDF y el DOCX.
 * Todo proviene del CV de Ian, LinkedIn y los proyectos verificados del portafolio.
 */
export const contact = {
  location: "San José, Costa Rica",
  email: "iancastillogazel@gmail.com",
  phone: "+506 6377 7793",
  linkedin: { label: "linkedin.com/in/iancastillogazel", url: "https://www.linkedin.com/in/iancastillogazel" },
  github: { label: "github.com/Castillo2308", url: "https://github.com/Castillo2308" },
  portfolio: { label: "iancastillogazel-dev.vercel.app", url: "https://iancastillogazel-dev.vercel.app" },
};

export const cv = {
  es: {
    lang: "es",
    file: "Ian-Castillo-Gazel-CV-ES",
    name: "Ian Castillo Gazel",
    title: "Desarrollador Full Stack",
    h: {
      summary: "Perfil profesional",
      experience: "Experiencia profesional",
      projects: "Proyectos",
      skills: "Habilidades técnicas",
      education: "Formación académica",
      certs: "Certificaciones",
      languages: "Idiomas",
    },
    summary:
      "Desarrollador Full Stack junior con experiencia en sitios web en producción: en mi práctica profesional rediseñé por completo tres sitios de turismo y producción audiovisual y llevé su rendimiento a 95–98 en PageSpeed móvil. Desarrollo aplicaciones web con React, Next.js, Node.js, Python (FastAPI), PHP y Java (Spring Boot) sobre PostgreSQL, MySQL y MongoDB, con la seguridad integrada desde el diseño. Técnico Medio en Desarrollo Web con formación Cisco en redes y Linux; ingreso a Ingeniería en Sistemas de Computación (Universidad Fidélitas) en enero de 2027.",
    experience: [
      {
        org: "Cucumelo Films",
        place: "San José, Costa Rica",
        role: "Desarrollador Web · Práctica profesional supervisada",
        date: "oct. – nov. 2026",
        points: [
          "Rediseñé de principio a fin los sitios en producción de Cucumelo Films, Kuna Yala Adventures y Shuttle Costa Rica, en español e inglés, con WordPress, SiteOrigin y HTML, CSS y JavaScript a medida.",
          "Desarrollé plantillas y funciones del tema en PHP sobre MySQL, y revisé y reforcé la seguridad de los tres sitios.",
          "Optimicé el rendimiento con capas en PHP que difieren scripts, cargan los videos bajo demanda y sirven imágenes WebP: landing pages con 95–98 en PageSpeed móvil y la página de inicio de Kuna Yala de 72 a 93.",
          "Optimicé el SEO técnico de las 42 páginas bilingües de Kuna Yala con Yoast: frases clave, títulos y metadescripciones.",
        ],
      },
      {
        org: "EverPure Home Services",
        place: "Estados Unidos · remoto",
        role: "Desarrollador Full Stack · Freelance",
        date: "oct. 2026",
        points: [
          "Diseñé, desarrollé y publiqué everpurehomeservices.com, sitio de una empresa de limpieza residencial premium, con React 19, TypeScript, Vite y React Router: páginas por servicio, calculadora de precios y siete idiomas, con dominio propio y despliegue continuo en Cloudflare Pages desde GitHub.",
        ],
      },
    ],
    projects: [
      {
        name: "COMET — PWA de seguridad ciudadana",
        context: "",
        date: "feb. – nov. 2025",
        link: { label: "cometorg.vercel.app", url: "https://cometorg.vercel.app" },
        points: [
          "Proyecto de Expotec 2025 (CEDES Don Bosco) desarrollado en equipo con la Municipalidad de Alajuelita: reportes de incidentes con imágenes, foro, seguimiento de buses en tiempo real, alertas municipales, chatbot y panel de administración.",
          "API REST en Express con ocho módulos sobre PostgreSQL y MongoDB, JWT, rate limiting y Helmet; moderación automática con Google Cloud Vision y Perspective API.",
        ],
      },
      {
        name: "MercadoLibre Clone — Marketplace full stack",
        context: "",
        date: "abr. – ago. 2026",
        link: { label: "mercado-libre-ashen.vercel.app", url: "https://mercado-libre-ashen.vercel.app" },
        points: [
          "Desarrollado en equipo: catálogo con filtros y reseñas, carrito persistente, mensajería entre usuarios, pedidos, verificación de correo e inicio de sesión en dos pasos; Next.js, TypeScript, Prisma, PostgreSQL (Neon), Zustand y Vercel.",
        ],
      },
      {
        name: "DineMaster — Gestión de restaurantes",
        context: "",
        date: "oct. – dic. 2025",
        link: { label: "github.com/Castillo2308/DineMaster-Frontend-Backend", url: "https://github.com/Castillo2308/DineMaster-Frontend-Backend" },
        points: [
          "Reservas con lista de espera, mesas y turnos, comandas a cocina, punto de venta, fidelización por puntos y reportes, con cinco roles; API REST en FastAPI, SQLAlchemy y PostgreSQL con JWT por roles y panel en React.",
        ],
      },
      {
        name: "EcoTransCR — Rediseño web",
        context: "",
        date: "2026",
        link: { label: "g-noma.com/ecotranscr", url: "https://www.g-noma.com/ecotranscr/" },
        points: [
          "Sitio de transporte turístico en Guanacaste: rediseño de sus 119 páginas en WordPress sin modificar textos y conservando la edición del cliente, a partir de un prototipo en React, Vite y Tailwind.",
        ],
      },
    ],
    skills: [
      ["Lenguajes", "TypeScript, JavaScript (ES6+), Python, PHP, Java, SQL, HTML5, CSS3"],
      ["Frontend", "React, Next.js, Tailwind CSS, Bootstrap, diseño responsive"],
      ["Backend", "Node.js, Express, FastAPI, Spring Boot, APIs REST, autenticación JWT"],
      ["Datos", "PostgreSQL, MySQL, MongoDB, SQL Server, Supabase, Prisma, SQLAlchemy"],
      ["Web y CMS", "WordPress (temas en PHP), SiteOrigin, SEO técnico, rendimiento web (Core Web Vitals)"],
      ["DevOps", "Git, GitHub, GitHub Actions, Docker, Linux, Vercel, Cloudflare Pages"],
      ["IA y seguridad", "Integración de LLM, Google Cloud Vision, refuerzo de seguridad web, redes Cisco"],
      ["Prácticas", "POO, MVC, Clean Code; resolución de problemas, trabajo en equipo y aprendizaje autodidacta"],
    ],
    education: [
      {
        org: "Universidad Fidélitas",
        place: "San José",
        role: "Bachillerato en Ingeniería en Sistemas de Computación",
        date: "Ingreso: ene. 2027",
      },
      {
        org: "CEDES Don Bosco",
        place: "San José",
        role: "Técnico Medio en Desarrollo Web",
        date: "2021 – dic. 2026",
      },
    ],
    certs: [
      [
        "Cisco Networking Academy",
        "CCNA: Introduction to Networks (2025) · CCNA: Switching, Routing, and Wireless Essentials (2025) · IT Essentials (2025) · Python Essentials 1 y 2 (2025) · Network Technician Career Path (2024) · Networking Essentials · Linux Essentials",
      ],
      ["IBM", "Web Development Fundamentals (2026) · Cloud Computing Fundamentals (2026) · Artificial Intelligence Fundamentals (2026)"],
    ],
    languages: "Español (nativo) · Inglés B2 (intermedio alto)",
  },

  en: {
    lang: "en",
    file: "Ian-Castillo-Gazel-CV-EN",
    name: "Ian Castillo Gazel",
    title: "Full Stack Developer",
    h: {
      summary: "Summary",
      experience: "Professional Experience",
      projects: "Projects",
      skills: "Technical Skills",
      education: "Education",
      certs: "Certifications",
      languages: "Languages",
    },
    summary:
      "Junior Full Stack Developer with hands-on experience on live production websites: during my internship I fully redesigned three tourism and video production websites and brought their performance to 95–98 on mobile PageSpeed. I build web applications with React, Next.js, Node.js, Python (FastAPI), PHP and Java (Spring Boot) on PostgreSQL, MySQL and MongoDB, with security built in from the design stage. Intermediate Technician in Web Development with Cisco networking and Linux training; starting a B.S. in Computer Systems Engineering (Universidad Fidélitas) in January 2027.",
    experience: [
      {
        org: "Cucumelo Films",
        place: "San José, Costa Rica",
        role: "Web Developer · Supervised Internship",
        date: "Oct – Nov 2026",
        points: [
          "Redesigned the live websites of Cucumelo Films, Kuna Yala Adventures and Shuttle Costa Rica end to end, in English and Spanish, with WordPress, SiteOrigin and custom HTML, CSS and JavaScript.",
          "Built WordPress theme templates and functions in PHP on MySQL, and reviewed and hardened the security of all three sites.",
          "Improved performance with PHP layers that defer scripts, load videos on demand and serve WebP images: landing pages at 95–98 on mobile PageSpeed and the Kuna Yala home page from 72 to 93.",
          "Optimized technical SEO across Kuna Yala's 42 bilingual pages in Yoast: focus keyphrases, titles and meta descriptions.",
        ],
      },
      {
        org: "EverPure Home Services",
        place: "United States · Remote",
        role: "Full Stack Developer · Freelance",
        date: "Oct 2026",
        points: [
          "Designed, built and launched everpurehomeservices.com for a premium residential cleaning company with React 19, TypeScript, Vite and React Router: a page per service, a pricing calculator and seven languages, with a custom domain and continuous deployment on Cloudflare Pages from GitHub.",
        ],
      },
    ],
    projects: [
      {
        name: "COMET — Civic Safety PWA",
        context: "",
        date: "Feb – Nov 2025",
        link: { label: "cometorg.vercel.app", url: "https://cometorg.vercel.app" },
        points: [
          "Expotec 2025 project (CEDES Don Bosco) built as a team with the Municipality of Alajuelita: incident reports with photos, forum, real-time bus tracking, municipal alerts, a chatbot and an admin dashboard.",
          "Express REST API with eight modules on PostgreSQL and MongoDB, JWT, rate limiting and Helmet; automated moderation with Google Cloud Vision and Perspective API.",
        ],
      },
      {
        name: "MercadoLibre Clone — Full Stack Marketplace",
        context: "",
        date: "Apr – Aug 2026",
        link: { label: "mercado-libre-ashen.vercel.app", url: "https://mercado-libre-ashen.vercel.app" },
        points: [
          "Team project: filterable catalog with reviews, persistent cart, user messaging, orders, email verification and two-factor login; Next.js, TypeScript, Prisma, PostgreSQL (Neon), Zustand and Vercel.",
        ],
      },
      {
        name: "DineMaster — Restaurant Management System",
        context: "",
        date: "Oct – Dec 2025",
        link: { label: "github.com/Castillo2308/DineMaster-Frontend-Backend", url: "https://github.com/Castillo2308/DineMaster-Frontend-Backend" },
        points: [
          "Reservations with a waitlist, tables and shifts, kitchen orders, point of sale, loyalty points and reports across five user roles; FastAPI, SQLAlchemy and PostgreSQL REST API with role-based JWT and a React dashboard.",
        ],
      },
      {
        name: "EcoTransCR — Website Redesign",
        context: "",
        date: "2026",
        link: { label: "g-noma.com/ecotranscr", url: "https://www.g-noma.com/ecotranscr/" },
        points: [
          "Tourism transportation site in Guanacaste: redesigned all 119 pages in WordPress without changing any copy and while keeping client editing intact, starting from a React, Vite and Tailwind prototype.",
        ],
      },
    ],
    skills: [
      ["Languages", "TypeScript, JavaScript (ES6+), Python, PHP, Java, SQL, HTML5, CSS3"],
      ["Front end", "React, Next.js, Tailwind CSS, Bootstrap, responsive design"],
      ["Back end", "Node.js, Express, FastAPI, Spring Boot, REST APIs, JWT authentication"],
      ["Data", "PostgreSQL, MySQL, MongoDB, SQL Server, Supabase, Prisma, SQLAlchemy"],
      ["Web and CMS", "WordPress (PHP themes), SiteOrigin, technical SEO, web performance (Core Web Vitals)"],
      ["DevOps", "Git, GitHub, GitHub Actions, Docker, Linux, Vercel, Cloudflare Pages"],
      ["AI and security", "LLM integration, Google Cloud Vision, web security hardening, Cisco networking"],
      ["Practices", "OOP, MVC, Clean Code; problem solving, teamwork and self-directed learning"],
    ],
    education: [
      {
        org: "Universidad Fidélitas",
        place: "San José",
        role: "B.S. in Computer Systems Engineering",
        date: "Starting Jan 2027",
      },
      {
        org: "CEDES Don Bosco Technical College",
        place: "San José",
        role: "Intermediate Technician in Web Development (technical diploma)",
        date: "2021 – Dec 2026",
      },
    ],
    certs: [
      [
        "Cisco Networking Academy",
        "CCNA: Introduction to Networks (2025) · CCNA: Switching, Routing, and Wireless Essentials (2025) · IT Essentials (2025) · Python Essentials 1 & 2 (2025) · Network Technician Career Path (2024) · Networking Essentials · Linux Essentials",
      ],
      ["IBM", "Web Development Fundamentals (2026) · Cloud Computing Fundamentals (2026) · Artificial Intelligence Fundamentals (2026)"],
    ],
    languages: "Spanish (native) · English B2 (upper-intermediate)",
  },
};
