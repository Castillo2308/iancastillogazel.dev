import type { MetadataRoute } from "next";
import { es, profile as site } from "@/content";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} · ${es.role}`,
    short_name: "Ian Castillo",
    description: es.meta.description,
    lang: "es",
    start_url: "/",
    display: "standalone",
    background_color: "#080D18",
    theme_color: "#080D18",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
