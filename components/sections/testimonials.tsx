import { TestimonialsSlider } from "@/components/ui/testimonials-slider";
import { TESTIMONIALS } from "@/lib/site-data";

export function Testimonials() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="bg-sand/45 section-padding"
    >
      <div className="container-site">
        <h2
          id="testimonials-heading"
          data-reveal
          className="heading-section text-center text-ink"
        >
          In their words
        </h2>

        <div className="mt-14 md:mt-16">
          <TestimonialsSlider items={TESTIMONIALS} />
        </div>
      </div>
    </section>
  );
}
