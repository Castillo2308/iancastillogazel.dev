import type { ProjectSlug, SectionId } from "./shared";

/** Icono genérico (Lucide) para habilidades sin logotipo oficial. */
export type Glyph =
  | "database"
  | "api"
  | "cloud"
  | "network"
  | "wifi"
  | "route"
  | "bot"
  | "brain"
  | "shield"
  | "workflow"
  | "search"
  | "cart"
  | "megaphone"
  | "layers"
  | "server"
  | "code";

export type SkillItem = { name: string; icon?: string; glyph?: Glyph; color?: string };

export type Content = {
  lang: "es" | "en";
  meta: { title: string; description: string; ogAlt: string; keywords: string[] };
  role: string;
  specialties: string[];
  nav: Record<SectionId, string>;
  ui: {
    skip: string;
    backHome: string;
    openMenu: string;
    closeMenu: string;
    menu: string;
    lightMode: string;
    darkMode: string;
    language: string;
    switchTo: string;
    backToTop: string;
    newTab: string;
    jumpTo: string;
    scroll: string;
    sections: string;
    footerNav: string;
  };
  hero: {
    available: string;
    rolePrefix: string;
    roleSuffix: string;
    tagline: [string, string, string];
    intro: string;
    ctaProjects: string;
    ctaContact: string;
    ctaCv: string;
    stackLabel: string;
    portraitAlt: string;
  };
  about: {
    label: string;
    title: string;
    paragraphs: string[];
    facts: { label: string; value: string; note?: string }[];
    statsTitle: string;
    stats: { value: string; label: string; source: string }[];
  };
  expertise: {
    title: string;
    intro: string;
    tiers: {
      name: string;
      hint: string;
      areas: { title: string; text: string; tags: string[]; glyph: Glyph }[];
    }[];
  };
  projects: {
    label: string;
    title: string;
    intro: string;
    view: string;
    demo: string;
    repo: string;
    techLabel: string;
    caseOpen: string;
    caseClose: string;
    caseLabels: { challenge: string; role: string; decisions: string; results: string; gallery: string; architecture: string };
    items: Record<
      ProjectSlug,
      {
        client?: string;
        category: string;
        description: string;
        highlights: string[];
        imageAlt: string;
        note?: string;
        caseStudy: {
          challenge: string;
          role: string;
          decisions: string[];
          results: string[];
          gallery?: { src: string; alt: string; kind: "wide" | "phone" }[];
          architecture?: { client: string; api: string; services: string[]; caption: string };
        };
      }
    >;
  };
  experience: {
    label: string;
    title: string;
    intro: string;
    techLabel: string;
    jobs: { role: string; org: string; kind?: string; period?: string; summary: string; points: string[]; tags: string[] }[];
    educationTitle: string;
    education: { school: string; degree: string; period: string; status: string; upcoming?: boolean }[];
    languagesTitle: string;
    languages: { name: string; level: string; detail?: string; value: number }[];
  };
  skills: {
    label: string;
    title: string;
    intro: string;
    groups: { title: string; items: SkillItem[] }[];
    certsTitle: string;
    certsNote: string;
  };
  contact: {
    label: string;
    availability: string;
    cvTitle: string;
    cvText: string;
    title: string;
    intro: string;
    emailLabel: string;
    copy: string;
    copied: string;
    copyAria: string;
    copiedAria: string;
    formTitle: string;
    name: string;
    namePh: string;
    email: string;
    emailPh: string;
    message: string;
    messagePh: string;
    send: string;
    sending: string;
    sent: string;
    mailto: string;
    errRequired: string;
    errEmail: string;
    errSend: string;
    errNetwork: string;
    mailSubject: string;
  };
  footer: { rights: string };
};
