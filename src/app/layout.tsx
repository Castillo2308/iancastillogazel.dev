import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import { projects } from "@/data/projects";
import { certifications, education, experience } from "@/data/profile";
import { Providers } from "@/components/Providers";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "optional" });
const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  weight: ["600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.seoTitle, template: `%s | ${site.name}` },
  description: site.seoDescription,
  applicationName: `${site.name} · Portafolio`,
  authors: [{ name: site.name, url: site.linkedin }],
  creator: site.name,
  keywords: [
    "Ian Castillo Gazel",
    "desarrollador full stack",
    "desarrollador web Costa Rica",
    "desarrollo de aplicaciones web",
    "React",
    "Next.js",
    "bases de datos",
    "ciberseguridad",
    "inteligencia artificial",
    "desarrollo de software",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    locale: "es_CR",
    url: "/",
    siteName: `${site.name} · Portafolio`,
    title: site.seoTitle,
    description: site.seoDescription,
    firstName: "Ian",
    lastName: "Castillo Gazel",
    username: site.linkedinHandle,
  },
  twitter: { card: "summary_large_image", title: site.seoTitle, description: site.seoDescription },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: false },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#080D18" },
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
  ],
};

// Aplica el tema guardado antes del primer pintado (sin parpadeo). El oscuro es el predeterminado.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t='dark'}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='dark'}})()`;

const personId = `${site.url}/#ian-castillo-gazel`;
const current = experience[0];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: site.name,
      givenName: "Ian",
      familyName: "Castillo Gazel",
      jobTitle: site.role,
      description: site.seoDescription,
      url: site.url,
      image: `${site.url}/images/ian-castillo-gazel-desarrollador-full-stack.webp`,
      email: `mailto:${site.email}`,
      address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "CR" },
      worksFor: { "@type": "Organization", name: current.org, url: "https://cucumelofilms.com/" },
      alumniOf: { "@type": "EducationalOrganization", name: education.school },
      knowsAbout: [
        "Desarrollo full stack",
        "Desarrollo web",
        "Ciberseguridad",
        "Bases de datos",
        "Redes",
        "Inteligencia artificial",
        "React",
        "Next.js",
        "PHP",
        "Node.js",
        "Python",
      ],
      knowsLanguage: ["es", "en"],
      hasCredential: certifications
        .filter((c) => c.issuer)
        .map((c) => ({
          "@type": "EducationalOccupationalCredential",
          name: c.name,
          credentialCategory: "certificate",
          recognizedBy: { "@type": "Organization", name: c.issuer },
        })),
      sameAs: [site.github, site.linkedin].filter(Boolean),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: `${site.name} · Portafolio`,
      inLanguage: "es",
      author: { "@id": personId },
    },
    {
      "@type": "ProfilePage",
      "@id": `${site.url}/#profile`,
      url: site.url,
      name: site.seoTitle,
      inLanguage: "es",
      isPartOf: { "@id": `${site.url}/#website` },
      mainEntity: { "@id": personId },
      hasPart: projects.map((p) => ({
        "@type": "CreativeWork",
        name: p.name,
        description: p.description,
        url: p.url,
        image: `${site.url}${p.image ?? p.gallery?.[0]}`,
        keywords: p.tech.join(", "),
        creator: { "@id": personId },
        ...(p.github ? { codeRepository: p.github } : {}),
      })),
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className={`${inter.variable} ${interTight.variable} antialiased`}>
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent-bright focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-ink"
        >
          Saltar al contenido
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
