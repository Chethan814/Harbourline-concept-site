import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/sections/header";
import { Services } from "@/components/sections/services";
import { Process } from "@/components/sections/process";
import { CtaBand } from "@/components/sections/cta-band";
import { Footer } from "@/components/sections/footer";
import { MotionObserver } from "@/components/ui/motion-observer";

export const metadata: Metadata = {
  title: "Services — Harbourline",
  description:
    "Full-service planning and production for weddings, corporate gatherings, galas, and milestone dinners.",
};

export default function ServicesPage() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-sm focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-paper"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content">
        <section
          aria-labelledby="services-page-heading"
          className="bg-paper pt-36 md:pt-44"
        >
          <div className="container-site">
            <div className="max-w-3xl">
              <h1
                id="services-page-heading"
                className="font-heading text-[2.75rem] leading-[1.02] font-normal tracking-[-0.025em] text-ink sm:text-6xl lg:text-7xl"
              >
                One small team, <em className="text-accent">first note to last pour.</em>
              </h1>
              <p className="mt-8 max-w-2xl text-base leading-relaxed text-ink/80 md:text-lg">
                Whether you are hosting a candlelit courtyard wedding, a quiet
                leadership retreat, or a four-hundred-guest gala, one dedicated
                studio holds the design, kitchen, music, and floor cues together.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Link
                  href="/#planner"
                  className="inline-flex items-center justify-center bg-ink px-7 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Sketch your night
                </Link>
                <Link
                  href="/#work"
                  className="link-underline text-sm font-medium text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  See a few evenings
                </Link>
              </div>
            </div>
          </div>
        </section>

        <Services />
        <Process />
        <CtaBand />
      </main>
      <Footer />
      <MotionObserver />
    </>
  );
}
