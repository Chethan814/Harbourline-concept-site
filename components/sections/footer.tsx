import Image from "next/image";
import Link from "next/link";
import { DETAIL_PHOTOS, FOOTER_LINKS, SITE } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="bg-paper pt-20 pb-12">
      <div className="container-site">
        {/* Six detail photos */}
        <div className="mb-16">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-heading text-2xl text-ink">Small details</p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {DETAIL_PHOTOS.map((photo) => (
              <div
                key={photo.src}
                className="group relative aspect-square overflow-hidden bg-sand/50"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={360}
                  height={360}
                  sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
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
            <p className="mt-3 text-sm text-ink">{SITE.email}</p>
          </div>

          <div className="md:col-span-2">
            <h2 className="font-body text-sm text-muted">
              Pages
            </h2>
            <ul className="mt-3 space-y-2">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-1 text-sm text-ink transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-ink/10 pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>{SITE.copyright}</p>
          <p>
            {SITE.conceptNote}{" "}
            <a
              href="https://orbitflow.agency"
              target="_blank"
              rel="noreferrer"
              className="text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:text-accent"
            >
              orbitflow.agency
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
