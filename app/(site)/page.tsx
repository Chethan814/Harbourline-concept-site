import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { Story } from "@/components/sections/story";
import { PlannerSection } from "@/components/sections/planner-section";
import { FeaturedWork } from "@/components/sections/featured-work";
import { Process } from "@/components/sections/process";
import { Team } from "@/components/sections/team";
import { ConceptStrip } from "@/components/sections/concept-strip";
import { CtaBand } from "@/components/sections/cta-band";
import { Footer } from "@/components/sections/footer";
import { Services } from "@/components/sections/services";
import { MotionObserver } from "@/components/ui/motion-observer";

export default function HomePage() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-sm focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-paper"
      >
        Skip to main content
      </a>
      <Header transparentOnTop />
      <main id="main-content">
        <Hero />
        <Story />
        <PlannerSection />
        <FeaturedWork />
        <Process />
        <Team />
        <Services />
        <ConceptStrip />
        <CtaBand />
      </main>
      <Footer />
      <MotionObserver />
    </>
  );
}
