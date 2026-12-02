export const locales = ["es", "en"] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = "es";

export function isLang(value: string): value is Lang {
  return (locales as readonly string[]).includes(value);
}

/** Ruta pública de cada idioma: el español vive en la raíz y el inglés en /en. */
export function pathFor(lang: Lang) {
  return lang === "es" ? "/" : "/en";
}

export const ogLocale: Record<Lang, string> = { es: "es_CR", en: "en_US" };
