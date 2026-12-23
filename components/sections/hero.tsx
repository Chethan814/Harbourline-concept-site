import Image from "next/image";
import Link from "next/link";
import { HeroVideo } from "@/components/ui/hero-video";
import { HERO, type HeadlineLine } from "@/lib/site-data";

export function Hero() {
  const lines: readonly HeadlineLine[] = HERO.headlineLines;

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink text-paper md:items-center"
    >
      <Image
        src={HERO.image.src}
        alt={HERO.image.alt}
        width={HERO.image.width}
        height={HERO.image.height}
        priority
        fetchPriority="high"
        quality={65}
        sizes="100vw"
        className="absolute inset-0 h-full w-full object-cover object-[36%_50%] md:object-center"
      />
      <HeroVideo
        webm={HERO.video.webm}
        mp4={HERO.video.mp4}
        poster={HERO.image.src}
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/45 to-ink/30"
      />

      <div className="container-site relative z-10 pt-28 pb-24 md:py-32">
        <div className="max-w-4xl">
          <h1
            id="hero-heading"
            className="hero-fade font-heading text-[2.75rem] leading-[1.02] font-normal tracking-[-0.025em] text-paper sm:text-6xl sm:text-balance lg:text-[5.25rem]"
          >
            {lines.map((line, index) => (
              <span
                key={index}
                className="block whitespace-nowrap sm:inline sm:whitespace-normal"
              >
                {line.text}
                {line.text && line.emphasis ? " " : null}
                {line.emphasis && (
                  <em className="text-sand">{line.emphasis}</em>
                )}{" "}
              </span>
            ))}
          </h1>

          <p
            className="hero-fade mt-8 max-w-xl text-base leading-relaxed text-paper/85 md:text-lg"
            style={{ animationDelay: "300ms" }}
          >
            {HERO.subtitle}
          </p>
          <p
            className="hero-fade mt-3 font-heading text-lg italic text-paper"
            style={{ animationDelay: "350ms" }}
          >
            {HERO.signature}
          </p>

          <div
            className="hero-fade mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"
            style={{ animationDelay: "420ms" }}
          >
            <Link
              href={HERO.primaryCta.href}
              className="inline-flex items-center justify-center bg-paper px-7 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-accent hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
            >
              {HERO.primaryCta.label}
            </Link>
            <Link
              href={HERO.secondaryCta.href}
              className="link-underline text-sm font-medium text-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
            >
              {HERO.secondaryCta.label}
            </Link>
          </div>
        </div>
      </div>

      <a
        href="#story"
        aria-label="Scroll to our story"
        className="scroll-cue-bounce absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 text-paper/70 transition-colors hover:text-paper md:block"
      >
        <span aria-hidden="true" className="block h-10 w-px bg-current" />
      </a>
    </section>
  );
}
