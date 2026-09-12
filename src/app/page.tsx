import { AboutSection } from "@/components/AboutSection";
import { BackgroundGrid } from "@/components/BackgroundGrid";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { WorkflowSection } from "@/components/WorkflowSection";

export default function Home() {
  return (
    <>
      <BackgroundGrid />
      <div className="relative z-10">
        <a
          href="#inicio"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-zinc-900 focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Saltar al contenido
        </a>
        <Navbar />
        <main>
          <Hero />
          <ProjectsSection />
          <WorkflowSection />
          <AboutSection />
        </main>
        <Footer />
      </div>
    </>
  );
}
