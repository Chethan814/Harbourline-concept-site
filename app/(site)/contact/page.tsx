import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/sections/header";
import { Testimonials } from "@/components/sections/testimonials";
import { Footer } from "@/components/sections/footer";
import { ContactForm } from "@/components/ui/contact-form";
import { MotionObserver } from "@/components/ui/motion-observer";
import { SITE } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact — Harbourline",
  description:
    "Tell Harbourline about your upcoming wedding, gala, corporate gathering, or private dinner.",
};

export default function ContactPage() {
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
          aria-labelledby="contact-heading"
          className="bg-paper pt-36 pb-20 md:pt-44 md:pb-28"
        >
          <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <h1
                id="contact-heading"
                className="font-heading text-[2.75rem] leading-[1.02] font-normal tracking-[-0.025em] text-ink sm:text-6xl"
              >
                Tell us about <em className="text-accent">the night.</em>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/80">
                A few early details is plenty. Claire reads every note and
                writes back herself within two working days.
              </p>

              <div className="mt-10">
                <ContactForm />
              </div>
            </div>

            <div className="space-y-8 lg:col-span-5 lg:pt-20">
              <figure>
                <Image
                  src="/images/studio-map.webp"
                  alt="Static map showing Harbourline studio location at 240 Mercer Wharf near the Halifax waterfront"
                  width={900}
                  height={675}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="aspect-[4/3] h-auto w-full object-cover"
                />
                <figcaption className="caption mt-3">
                  240 Mercer Wharf, Suite 4B — Halifax Waterfront
                </figcaption>
              </figure>

              <div className="border-t border-ink/15 pt-8">
                <h2 className="font-heading text-2xl font-normal tracking-tight text-ink">
                  Studio details
                </h2>
                <dl className="mt-6 space-y-5 text-sm">
                  <div>
                    <dt className="text-sm text-muted">
                      Address
                    </dt>
                    <dd className="mt-1.5 leading-relaxed text-ink">
                      {SITE.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted">
                      Email
                    </dt>
                    <dd className="mt-1.5">
                      <a
                        href={`mailto:${SITE.email}`}
                        className="text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:text-accent"
                      >
                        {SITE.email}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted">
                      Phone
                    </dt>
                    <dd className="mt-1.5 text-ink">{SITE.phone}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted">
                      Hours
                    </dt>
                    <dd className="mt-1.5 text-ink">
                      Monday – Friday, 9:00 AM – 5:30 PM AT
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        <Testimonials />
      </main>
      <Footer />
      <MotionObserver />
    </>
  );
}
