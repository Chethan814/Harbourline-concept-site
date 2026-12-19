import { PROCESS_STEPS } from "@/lib/site-data";

export function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="bg-sand/45 section-padding"
    >
      <div className="container-site">
        <h2 id="process-heading" data-reveal className="heading-section max-w-3xl text-ink">
          From first note to last pour
        </h2>

        <div data-timeline className="relative mt-16 md:mt-20">
          {/* Desktop timeline line that draws as you scroll */}
          <div
            aria-hidden="true"
            className="relative mb-10 hidden h-px w-full bg-ink/15 lg:block"
          >
            <div className="timeline-fill absolute inset-y-0 left-0 w-full bg-accent/70" />
          </div>

          <ol className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {PROCESS_STEPS.map((step) => (
              <li
                key={step.number}
                className="border-t border-ink/15 pt-6 lg:border-t-0 lg:pt-0"
              >
                <span className="font-heading text-lg italic text-accent tabular-nums">
                  {step.number}
                </span>
                <h3 className="mt-2 font-heading text-3xl font-normal tracking-tight text-ink">
                  {step.title}
                </h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink/80">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
