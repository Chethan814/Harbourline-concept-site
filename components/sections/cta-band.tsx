import Image from "next/image";
import Link from "next/link";
import { CTA_DUSK } from "@/lib/site-data";

export function CtaBand() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative overflow-hidden bg-ink section-padding text-paper"
    >
      <Image
        src={CTA_DUSK.src}
        alt={CTA_DUSK.alt}
        width={CTA_DUSK.width}
        height={CTA_DUSK.height}
        sizes="100vw"
        data-parallax
        className="parallax-media absolute inset-0 h-full w-full object-cover object-center"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-ink/60" />

      <div className="container-site relative z-10 max-w-4xl text-center">
        <h2 id="cta-heading" data-reveal className="heading-section text-paper">
          Tell us about the night <em>you’re imagining.</em>
        </h2>
        <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-paper/85 md:text-lg">
          A date, a rough guest count, and whatever is in your head, even if
          it’s only a feeling. Claire reads every note and writes back herself
          within two working days.
        </p>

        <Link
          href="/contact"
          className="mt-12 inline-flex items-center justify-center bg-paper px-8 py-4 text-sm font-medium text-ink transition-colors hover:bg-accent hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
        >
          Write to Claire
        </Link>
      </div>
    </section>
  );
}
