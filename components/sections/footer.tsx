import Image from "next/image";
import Link from "next/link";
import { INSTAGRAM_STRIP, SITE } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="bg-paper pt-20 pb-12">
      <div className="container-site">
        {/* Instagram-style 6-photo strip */}
        <div className="mb-16">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-heading text-2xl text-ink">From the journal</p>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="font-heading text-base italic text-ink link-underline"
            >
              {SITE.instagramHandle}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {INSTAGRAM_STRIP.map((photo) => (
              <a
                key={photo.src}
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="group relative aspect-square overflow-hidden bg-sand/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={360}
                  height={360}
                  sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 border-t border-ink/10 pt-14 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="font-heading text-2xl font-normal tracking-tight text-ink"
            >
              {SITE.name}
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              {SITE.tagline}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-body text-sm text-muted">
              Studio
            </h2>
            <address className="mt-3 not-italic text-sm leading-relaxed text-ink">
              {SITE.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </div>

          <div className="md:col-span-2">
            <h2 className="font-body text-sm text-muted">
              Contact
            </h2>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-3 inline-block text-sm text-ink transition-colors hover:text-accent"
            >
              {SITE.email}
            </a>
          </div>

          <div className="md:col-span-2">
            <h2 className="font-body text-sm text-muted">
              Social
            </h2>
            <ul className="mt-3 space-y-2">
              {SITE.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-ink transition-colors hover:text-accent"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-ink/10 pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>{SITE.copyright}</p>
          <p>{SITE.conceptNote}</p>
        </div>
      </div>
    </footer>
  );
}
