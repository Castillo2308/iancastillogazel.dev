import type { Lang } from "@/i18n";
import { es } from "./es";
import { en } from "./en";

export const content = { es, en } as const;
export { es, en };

export function getContent(lang: Lang) {
  return content[lang];
}

export type { Content, Glyph, SkillItem } from "./types";
export * from "./shared";
