import { SERVICES } from "@/lib/site-data";

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-paper section-padding scroll-mt-[4.5rem]"
    >
      <div className="container-site grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-5">
          <h2
            id="services-heading"
            data-reveal
            className="heading-section text-ink md:sticky md:top-28"
          >
            What we take off your plate
          </h2>
        </div>

        <ul className="md:col-span-7">
          {SERVICES.map((service) => (
            <li
              key={service.title}
              className="grid grid-cols-1 gap-2 border-t border-ink/15 py-7 last:border-b sm:grid-cols-[14rem_1fr] sm:gap-8"
            >
              <h3 className="font-heading text-xl font-normal tracking-tight text-ink">
                {service.title}
              </h3>
              <p className="text-[0.9375rem] leading-relaxed text-muted">
                {service.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
