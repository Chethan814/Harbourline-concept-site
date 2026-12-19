import Image from "next/image";
import { STORY } from "@/lib/site-data";

export function Story() {
  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="bg-paper section-padding scroll-mt-[4.5rem]"
    >
      <div className="container-site grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-12">
        {/* Photo first in the DOM, so it stacks above the text on mobile */}
        <figure className="md:col-span-5">
          <Image
            src={STORY.image.src}
            alt={STORY.image.alt}
            width={STORY.image.width}
            height={STORY.image.height}
            sizes="(min-width: 768px) 40vw, calc(100vw - 48px)"
            className="aspect-[4/5] h-auto w-full object-cover"
          />
          <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <span className="caption">{STORY.caption}</span>
            <span className="text-xs text-muted tabular-nums">
              {STORY.captionDate}
            </span>
          </figcaption>
        </figure>

        <div className="md:col-span-6 md:col-start-7 md:self-center">
          <h2 id="story-heading" data-reveal className="heading-section text-ink">
            {STORY.eyebrow}
          </h2>
          <p className="mt-6 font-heading text-xl italic leading-snug text-ink/80">
            {STORY.title}
          </p>

          <div className="mt-8 max-w-lg space-y-5 text-[1.0625rem] leading-[1.75] text-ink/85">
            {STORY.sentences.map((sentence) => (
              <p key={sentence}>{sentence}</p>
            ))}
          </div>

          <figure className="mt-10 max-w-lg border-l border-ink/25 pl-6">
            <blockquote className="font-heading text-xl leading-relaxed text-ink">
              {STORY.quote}
            </blockquote>
            <figcaption className="mt-3 text-sm text-muted">
              {STORY.attribution}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
