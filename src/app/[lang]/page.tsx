import { notFound } from "next/navigation";
import { isLang } from "@/i18n";
import { getContent } from "@/content";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const c = getContent(lang);

  return (
    <>
      <Navbar c={{ lang: c.lang, role: c.role, nav: c.nav, ui: c.ui }} />
      <main id="content">
        <Hero c={{ hero: c.hero, specialties: c.specialties, nav: c.nav, ui: c.ui, lang: c.lang }} />
        <About c={c} />
        <Projects c={c} />
        <Experience c={c} />
        <Skills c={c} />
        <Contact c={{ contact: c.contact, ui: c.ui, lang: c.lang }} />
      </main>
      <Footer c={c} />
      <BackToTop label={c.ui.backToTop} />
    </>
  );
}
