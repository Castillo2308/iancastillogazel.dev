import type { MetadataRoute } from "next";
import { profile } from "@/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { "es-CR": `${profile.url}/`, en: `${profile.url}/en` };
  return [
    {
      url: `${profile.url}/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      alternates: { languages },
      images: [`${profile.url}${profile.portrait}`],
    },
    {
      url: `${profile.url}/en`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: { languages },
      images: [`${profile.url}${profile.portrait}`],
    },
  ];
}
