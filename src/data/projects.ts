/**
 * Proyectos destacados. Para añadir uno, agrega un objeto a `projects`.
 * - `image`: captura en /public/projects (16:10, ancho 1440 px).
 * - `gallery`: capturas de móvil; sustituye a `image` por tres teléfonos.
 * - `github`: omítelo si el código es privado.
 * - `note`: línea breve bajo los enlaces (p. ej. "Sitio en servidor de pruebas").
 */
export type Project = {
  slug: string;
  name: string;
  client?: string;
  category: string;
  description: string;
  highlights: string[];
  tech: string[];
  url: string;
  urlLabel?: string;
  github?: string;
  image?: string;
  gallery?: string[];
  imageAlt: string;
  note?: string;
};

export const projects: Project[] = [
  {
    slug: "ecotranscr",
    name: "EcoTransCR",
    client: "Ecotrans Costa Rica",
    category: "Transporte turístico · Rediseño web",
    description:
      "Rediseño del sitio de Ecotrans, empresa de traslados privados y compartidos en Guanacaste. La portada pone en primer plano los traslados desde el aeropuerto de Liberia (LIR), con un panel de cotización por destino, fecha y pasajeros y una vista clara de la flota.",
    highlights: [
      "Páginas en inglés y español",
      "Panel de cotización con destino, fecha y número de pasajeros",
      "Todas las páginas siguen siendo editables desde el constructor de páginas",
    ],
    tech: ["WordPress", "SiteOrigin", "PHP", "JavaScript", "CSS"],
    url: "https://www.g-noma.com/ecotranscr/",
    image: "/projects/ecotranscr-traslados-aeropuerto-liberia.webp",
    imageAlt: "Portada de EcoTransCR con una buseta, el titular de traslados del aeropuerto de Liberia y el panel de cotización",
    note: "Publicado en el servidor de pruebas de la agencia",
  },
  {
    slug: "tours-panama",
    name: "Tours Panama",
    client: "Kuna Yates",
    category: "Turismo y experiencias · Sitio web",
    description:
      "Sitio de experiencias privadas en yate, catamarán y lancha por las islas de San Blas (Guna Yala), en Panamá. Presenta las salidas, la flota, cómo es el día a bordo, qué incluye cada viaje y las preguntas frecuentes, con una pieza interactiva para planificar la ruta.",
    highlights: [
      "Planificador «Arma tu ruta» con mapa de islas que calcula millas, tiempo y precio estimado y envía la ruta por WhatsApp",
      "Versiones en español e inglés",
      "Encabezado y pie integrados en el tema de WordPress y secciones editables desde SiteOrigin",
    ],
    tech: ["WordPress", "SiteOrigin", "PHP", "JavaScript", "CSS", "Polylang"],
    url: "https://www.g-noma.com/kunayate/es/inicio-2",
    image: "/projects/tours-panama-kuna-yates-yates-privados-san-blas.webp",
    imageAlt: "Portada de Kuna Yates con el titular «El mar, a tu manera» sobre una vista aérea de veleros en San Blas",
    note: "Sitio en desarrollo, publicado en el servidor de pruebas",
  },
  {
    slug: "comet",
    name: "Comet",
    client: "Con la Municipalidad de Alajuelita",
    category: "Seguridad ciudadana · Aplicación web progresiva",
    description:
      "Plataforma de seguridad ciudadana desarrollada en equipo con la Municipalidad de Alajuelita. Los vecinos reportan incidentes con imágenes, participan en un foro comunitario, consultan eventos y siguen las rutas de bus; el municipio coordina todo desde un panel de administración.",
    highlights: [
      "PWA instalable con mapas en tiempo real, modo oscuro y uso sin conexión",
      "Autenticación JWT, rate limiting y cabeceras de seguridad con Helmet",
      "Moderación de contenido con Google Vision API",
    ],
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express", "PostgreSQL", "Google Vision API"],
    url: "https://cometorg.vercel.app",
    urlLabel: "Ver demo",
    github: "https://github.com/Castillo2308/Comet",
    gallery: [
      "/projects/comet-pwa-seguridad-ciudadana-1.webp",
      "/projects/comet-pwa-seguridad-ciudadana-2.webp",
      "/projects/comet-pwa-seguridad-ciudadana-3.webp",
    ],
    imageAlt:
      "Tres pantallas de Comet: inicio del vecino con reportes y noticias, el asistente de la app y el mapa con buses en servicio",
    note: "La demo abre en la pantalla de inicio de sesión",
  },
  {
    slug: "cucumelo-films",
    name: "Cucumelo Films",
    client: "Cucumelo Films",
    category: "Producción audiovisual · Rediseño web",
    description:
      "Rediseño completo del sitio de Cucumelo Films, productora audiovisual costarricense dedicada a publicidad, documentales y televisión. Sus proyectos se presentan en un slider a pantalla completa, con páginas para la productora, sus servicios, su portafolio y un blog.",
    highlights: [
      "Versiones en español e inglés",
      "Landing pages de Reels y corrección de color para campañas, con 95–98 en PageSpeed móvil",
      "Plantillas y funciones del tema en PHP sobre MySQL, y refuerzo de la seguridad del sitio",
    ],
    tech: ["WordPress", "PHP", "MySQL", "SiteOrigin", "JavaScript", "CSS", "Yoast SEO"],
    url: "https://cucumelofilms.com/",
    image: "/projects/cucumelo-films-productora-audiovisual.webp",
    imageAlt: "Portada de Cucumelo Films con el título del documental «La cara oculta» sobre una escena de calle",
  },
];
