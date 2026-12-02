import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} · ${site.role}`,
    short_name: "Ian Castillo",
    description: site.seoDescription,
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
