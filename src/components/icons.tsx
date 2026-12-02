import {
  siCisco,
  siCss,
  siDocker,
  siExpress,
  siFastapi,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siLinux,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPhp,
  siPostgresql,
  siPython,
  siReact,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siWordpress,
} from "simple-icons";
import { useId } from "react";

/**
 * Marcas disponibles. `color` es el color oficial que aparece al pasar el cursor;
 * "ink" usa el color de texto del tema (blanco en oscuro, negro en claro).
 */
const brands = {
  html: { icon: siHtml5, color: "#E34F26" },
  css: { icon: siCss, color: "#1572B6" },
  javascript: { icon: siJavascript, color: "#F7DF1E" },
  typescript: { icon: siTypescript, color: "#3178C6" },
  react: { icon: siReact, color: "#61DAFB" },
  nextjs: { icon: siNextdotjs, color: "ink" },
  tailwind: { icon: siTailwindcss, color: "#06B6D4" },
  php: { icon: siPhp, color: "#777BB4" },
  python: { icon: siPython, color: "#3776AB", dual: ["#3776AB", "#FFD43B"] },
  nodejs: { icon: siNodedotjs, color: "#339933" },
  express: { icon: siExpress, color: "ink" },
  fastapi: { icon: siFastapi, color: "#009688" },
  mysql: { icon: siMysql, color: "#4479A1" },
  postgresql: { icon: siPostgresql, color: "#4169E1" },
  mongodb: { icon: siMongodb, color: "#47A248" },
  supabase: { icon: siSupabase, color: "#3FCF8E" },
  git: { icon: siGit, color: "#F05032" },
  github: { icon: siGithub, color: "ink" },
  docker: { icon: siDocker, color: "#2496ED" },
  wordpress: { icon: siWordpress, color: "#21759B" },
  linux: { icon: siLinux, color: "#E0A800" },
  cisco: { icon: siCisco, color: "#1BA0D7" },
} as const;

export type BrandKey = keyof typeof brands;

/**
 * Logotipo de marca. Por defecto toma el color del texto; dentro de un elemento con
 * la clase `brand-trigger`, recupera su color oficial al pasar el cursor (ver globals.css).
 */
export function BrandIcon({
  name,
  className,
  title,
}: {
  name: string;
  className?: string;
  title?: string;
}) {
  const uid = useId();
  const brand = brands[name as BrandKey];
  if (!brand) return null;
  const color = brand.color === "ink" ? "var(--ink)" : brand.color;
  const dual = "dual" in brand ? brand.dual : undefined;
  const gradId = `bg-${name}-${uid.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <svg
      viewBox="0 0 24 24"
      className={`brand ${className ?? ""}`}
      style={{ "--brand": color } as React.CSSProperties}
      fill="currentColor"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
    >
      {dual && (
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0.5" stopColor={dual[0]} />
            <stop offset="0.5" stopColor={dual[1]} />
          </linearGradient>
        </defs>
      )}
      <path d={brand.icon.path} />
      {dual && <path d={brand.icon.path} fill={`url(#${gradId})`} className="brand-dual" />}
    </svg>
  );
}

export function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden focusable="false">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.6h.05c.53-1 1.84-2.05 3.79-2.05 4.05 0 4.8 2.67 4.8 6.13v5.32h-4v-4.72c0-1.13-.02-2.58-1.57-2.58-1.57 0-1.81 1.23-1.81 2.5v4.8h-4v-11Z" />
    </svg>
  );
}

/** Monograma "IC": la I como barra vertical y la C como corchete angular abierto. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 32" className={className} aria-hidden focusable="false">
      <rect x="2" y="3" width="6" height="26" rx="1" fill="currentColor" />
      <path d="M37 3H22.5L12 13.5v5L22.5 29H37v-6H25l-6.5-6.5v-1L25 9h12V3Z" fill="currentColor" />
    </svg>
  );
}
