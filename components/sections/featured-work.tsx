import { PortfolioGrid } from "@/components/ui/portfolio-grid";
import { PORTFOLIO } from "@/lib/site-data";

export function FeaturedWork() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="bg-paper section-padding scroll-mt-[4.5rem]"
    >
      <div className="container-site">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 id="work-heading" data-reveal className="heading-section max-w-3xl text-ink">
            Evenings we’d love to plan
          </h2>
          <p className="caption shrink-0">Sample events. Tap any photo to see it larger.</p>
        </div>

        <div className="mt-16 md:mt-20">
          <PortfolioGrid items={PORTFOLIO} />
        </div>
      </div>
    </section>
  );
}
