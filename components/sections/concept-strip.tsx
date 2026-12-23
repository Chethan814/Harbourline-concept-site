import { CONCEPT } from "@/lib/site-data";

/** Says plainly what is invented on this site and what is real. */
export function ConceptStrip() {
  return (
    <section
      id="concept"
      aria-labelledby="concept-heading"
      className="bg-sand/45 section-padding"
    >
      <div className="container-site grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
        <h2
          id="concept-heading"
          data-reveal
          className="heading-section text-ink md:col-span-5"
        >
          {CONCEPT.heading}
        </h2>
        <dl className="md:col-span-7">
          {CONCEPT.rows.map((row) => (
            <div
              key={row.term}
              className="grid grid-cols-1 gap-2 border-t border-ink/15 py-7 last:border-b sm:grid-cols-[9rem_1fr] sm:gap-8"
            >
              <dt className="font-heading text-xl tracking-tight text-ink">
                {row.term}
              </dt>
              <dd className="text-[0.9375rem] leading-relaxed text-ink/80">
                {row.detail}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
