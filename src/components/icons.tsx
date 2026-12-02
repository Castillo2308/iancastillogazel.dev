import {
  siCisco,
  siClaude,
  siCloudflare,
  siCss,
  siDocker,
  siExpress,
  siFastapi,
  siGit,
  siGithub,
  siGnubash,
  siGooglecloud,
  siHtml5,
  siJavascript,
  siLinux,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPhp,
  siPostgresql,
  siPrisma,
  siPython,
  siReact,
  siShopify,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
  siVite,
  siWordpress,
} from "simple-icons";
import {
  Bot,
  BrainCircuit,
  Cloud,
  Code,
  Database,
  Layers,
  Megaphone,
  Network,
  Route,
  Search,
  Server,
  ShieldCheck,
  ShoppingCart,
  Webhook,
  Wifi,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { useId } from "react";
import type { Glyph } from "@/content";

/**
 * Logotipos oficiales (Simple Icons) con su color de marca.
 * "ink" = color de texto del tema, para marcas negras (Next.js, GitHub, Vercel…).
 */
const brands = {
  html: { icon: siHtml5, color: "#E34F26" },
  css: { icon: siCss, color: "#1572B6" },
  javascript: { icon: siJavascript, color: "#F7DF1E" },
  typescript: { icon: siTypescript, color: "#3178C6" },
  react: { icon: siReact, color: "#61DAFB" },
  nextjs: { icon: siNextdotjs, color: "ink" },
  tailwind: { icon: siTailwindcss, color: "#06B6D4" },
  vite: { icon: siVite, color: "#9135FF" },
  php: { icon: siPhp, color: "#777BB4" },
  python: { icon: siPython, color: "#3776AB", dual: ["#3776AB", "#FFD43B"] },
  nodejs: { icon: siNodedotjs, color: "#339933" },
  express: { icon: siExpress, color: "ink" },
  fastapi: { icon: siFastapi, color: "#009688" },
  prisma: { icon: siPrisma, color: "ink" },
  mysql: { icon: siMysql, color: "#4479A1" },
  postgresql: { icon: siPostgresql, color: "#4169E1" },
  mongodb: { icon: siMongodb, color: "#47A248" },
  supabase: { icon: siSupabase, color: "#3FCF8E" },
  git: { icon: siGit, color: "#F05032" },
  github: { icon: siGithub, color: "ink" },
  docker: { icon: siDocker, color: "#2496ED" },
  vercel: { icon: siVercel, color: "ink" },
  cloudflare: { icon: siCloudflare, color: "#F38020" },
  wordpress: { icon: siWordpress, color: "#21759B" },
  shopify: { icon: siShopify, color: "#7AB55C" },
  linux: { icon: siLinux, color: "#E0A800" },
  bash: { icon: siGnubash, color: "#4EAA25" },
  cisco: { icon: siCisco, color: "#1BA0D7" },
  claude: { icon: siClaude, color: "#D97757" },
  googlecloud: { icon: siGooglecloud, color: "#4285F4" },
} as const;

export type BrandKey = keyof typeof brands;

const glyphs: Record<Glyph, LucideIcon> = {
  database: Database,
  api: Webhook,
  cloud: Cloud,
  network: Network,
  wifi: Wifi,
  route: Route,
  bot: Bot,
  brain: BrainCircuit,
  shield: ShieldCheck,
  workflow: Workflow,
  search: Search,
  cart: ShoppingCart,
  megaphone: Megaphone,
  layers: Layers,
  server: Server,
  code: Code,
};

export function GlyphIcon({ name, className, color }: { name: Glyph; className?: string; color?: string }) {
  const Icon = glyphs[name];
  return <Icon className={className} style={color ? { color } : undefined} strokeWidth={1.8} aria-hidden />;
}

/**
 * Logotipo de marca a todo color. `mono` lo muestra en el color del texto
 * (útil para fondos de marca, botones y enlaces).
 */
export function BrandIcon({
  name,
  className,
  title,
  mono = false,
}: {
  name: string;
  className?: string;
  title?: string;
  mono?: boolean;
}) {
  const uid = useId();
  const brand = brands[name as BrandKey];
  if (!brand) return null;
  const color = mono ? "currentColor" : brand.color === "ink" ? "var(--ink)" : brand.color;
  const dual = !mono && "dual" in brand ? brand.dual : undefined;
  const gradId = `bg-${name}-${uid.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill={dual ? `url(#${gradId})` : color}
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
