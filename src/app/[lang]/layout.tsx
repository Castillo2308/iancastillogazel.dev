import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Inter, Inter_Tight } from "next/font/google";
import "../globals.css";
import { isLang, locales, ogLocale, pathFor, type Lang } from "@/i18n";
import { certifications, getContent, profile, projectBase } from "@/content";
import { Providers } from "@/components/Providers";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "optional" });
const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  weight: ["600", "700", "800"],
  display: "swap",
});

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const c = getContent(lang);
  const path = pathFor(lang);
  return {
    metadataBase: new URL(profile.url),
    title: { default: c.meta.title, template: `%s | ${profile.name}` },
    description: c.meta.description,
    applicationName: profile.name,
    authors: [{ name: profile.name, url: profile.linkedin }],
    creator: profile.name,
    keywords: c.meta.keywords,
    alternates: {
      canonical: path,
      languages: { "es-CR": "/", en: "/en", "x-default": "/" },
    },
    openGraph: {
      type: "profile",
      locale: ogLocale[lang],
      alternateLocale: lang === "es" ? [ogLocale.en] : [ogLocale.es],
      url: path,
      siteName: profile.name,
      title: c.meta.title,
      description: c.meta.description,
      firstName: "Ian",
      lastName: "Castillo Gazel",
      username: profile.linkedinHandle,
    },
    twitter: { card: "summary_large_image", title: c.meta.title, description: c.meta.description },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
    formatDetection: { telephone: false },
    category: "technology",
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#080D18" },
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
  ],
};

// Aplica el tema guardado antes del primer pintado (sin parpadeo). El oscuro es el predeterminado.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t='dark'}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='dark'}})()`;

function jsonLd(lang: Lang) {
  const c = getContent(lang);
  const pageUrl = `${profile.url}${lang === "es" ? "" : "/en"}`;
  const personId = `${profile.url}/#ian-castillo-gazel`;
  const job = c.experience.jobs[0];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        givenName: "Ian",
        familyName: "Castillo Gazel",
        jobTitle: c.role,
        description: c.meta.description,
        url: profile.url,
        image: `${profile.url}${profile.portrait}`,
        email: `mailto:${profile.email}`,
        address: { "@type": "PostalAddress", addressLocality: "San José", addressCountry: "CR" },
        worksFor: { "@type": "Organization", name: job.org, url: "https://cucumelofilms.com/" },
        alumniOf: { "@type": "EducationalOrganization", name: "CEDES Don Bosco" },
        knowsAbout: c.expertise.tiers.flatMap((t) => t.areas.map((a) => a.title)),
        knowsLanguage: [
          { "@type": "Language", name: "Spanish", alternateName: "es" },
          { "@type": "Language", name: "English", alternateName: "en" },
        ],
        hasCredential: certifications
          .filter((x) => x.issuer)
          .map((x) => ({
            "@type": "EducationalOccupationalCredential",
            name: x.name,
            credentialCategory: "certificate",
            recognizedBy: { "@type": "Organization", name: x.issuer },
          })),
        sameAs: [profile.github, profile.linkedin],
      },
      {
        "@type": "WebSite",
        "@id": `${profile.url}/#website`,
        url: profile.url,
        name: profile.name,
        inLanguage: ["es", "en"],
        author: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${pageUrl}#profile`,
        url: pageUrl,
        name: c.meta.title,
        inLanguage: lang,
        isPartOf: { "@id": `${profile.url}/#website` },
        mainEntity: { "@id": personId },
        hasPart: projectBase.map((p) => ({
          "@type": "CreativeWork",
          name: p.name,
          description: c.projects.items[p.slug].description,
          url: p.url,
          image: `${profile.url}${p.image}`,
          keywords: p.tech.join(", "),
          creator: { "@id": personId },
          ...("github" in p ? { codeRepository: p.github } : {}),
        })),
      },
    ],
  };
}

export default async function LangLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode; params: Promise<{ lang: string }> }>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const c = getContent(lang);

  return (
    <html lang={lang} data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(lang)) }} />
      </head>
      <body className={`${inter.variable} ${interTight.variable} antialiased`}>
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent-bright focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-ink"
        >
          {c.ui.skip}
        </a>
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  );
}
