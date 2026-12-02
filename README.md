# Ian Castillo Gazel — Portafolio

Next.js 15 (App Router) · TypeScript · Tailwind CSS 4 · Motion · Lenis · Lucide · Simple Icons

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # compilación de producción (incluye tipos y lint)
```

## Editar el contenido

Todo el texto sale de `src/data/`:

| Archivo | Contenido |
| --- | --- |
| `site.ts` | Nombre, titular, correo, GitHub, LinkedIn, disponibilidad (`available`), textos SEO |
| `projects.ts` | Proyectos. Para añadir uno, agrega un objeto al arreglo `projects` |
| `profile.ts` | Áreas, especialidades, habilidades, certificaciones, formación y experiencia |

Imágenes: `public/images` (retrato) y `public/projects` (capturas 16:10 de 1440 px, con nombres descriptivos).
Para usar el retrato original en alta resolución, reemplaza `public/images/ian-castillo-gazel-desarrollador-full-stack.webp`
manteniendo el encuadre, y también `src/assets/og-portrait.jpg` (imagen para redes sociales).

Los logotipos de tecnologías y su color de marca están en `src/components/icons.tsx`.

## Variables de entorno

| Variable | Uso |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | **Obligatoria al publicar.** URL pública (canonical, Open Graph, sitemap, robots, JSON-LD). En Vercel se usa el dominio de producción si no está definida |
| `RESEND_API_KEY` | Activa el envío del formulario por [Resend](https://resend.com). Sin ella, el formulario abre la app de correo del visitante con el mensaje listo |
| `CONTACT_TO` / `CONTACT_FROM` | Opcionales: destinatario y remitente verificado en Resend |

## SEO incluido

`lang="es"`, título y descripción en español, canonical, Open Graph (`es_CR`, tipo perfil) y Twitter Cards con imagen
generada (`/opengraph-image`), `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, favicon e icono de Apple,
JSON-LD con `Person`, `WebSite`, `ProfilePage` y los proyectos como `CreativeWork`.

## Tema y movimiento

Oscuro por defecto; la elección se guarda en `localStorage`. Todo el movimiento respeta `prefers-reduced-motion`.
