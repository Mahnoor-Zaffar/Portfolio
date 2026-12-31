import { useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/BackToTop";
import { Hero } from "@/features/hero/Hero";
import { Experience } from "@/features/experience/Experience";
import { Projects } from "@/features/projects/Projects";
import { Services } from "@/features/services/Services";
import { Leadership } from "@/features/leadership/Leadership";
import { Writing } from "@/features/writing/Writing";
import { Skills } from "@/features/skills/Skills";
import { Contact } from "@/features/contact/Contact";
import { FeaturedWork } from "@/features/featured/FeaturedWork";
import { UpstreamWork } from "@/features/upstream/UpstreamWork";

export default function App() {
  // The browser looks for the hash target before React renders, so shared case study links need a second try.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <>
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-pill focus:bg-primary focus:px-4 focus:py-2 focus:text-on-primary"
      >
        Skip to content
      </a>

      <Header />
      <main>
        <Hero />
        <FeaturedWork />
        <UpstreamWork />
        <Experience />
        <Services />
        <Projects />
        <Writing />
        <Leadership />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
