import Image from "next/image";
import { PortfolioDialog } from "@/components/ui/portfolio-lightbox";
import type { PortfolioItem } from "@/lib/site-data";

/** Server-rendered masonry grid; only the dialog hydrates on the client. */
export function PortfolioGrid({ items }: { items: readonly PortfolioItem[] }) {
  return (
    <>
      <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
        {items.map((item, idx) => (
          <figure
            key={item.id}
            className="group mb-10 break-inside-avoid"
          >
            <button
              type="button"
              data-portfolio-index={idx}
              data-cursor
              aria-label={`Open gallery view for ${item.title}`}
              className="relative block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <div className={`relative w-full overflow-hidden bg-sand/40 ${item.aspectClass}`}>
                <Image
                  src={item.image}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
            </button>
            {/* Always-visible caption: touch screens have no hover */}
            <figcaption className="mt-4">
              <span className="block font-heading text-xl font-normal tracking-tight text-ink">
                {item.title}
              </span>
              <span className="mt-1 block text-sm leading-relaxed text-muted">
                {item.detail} · {item.location}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      <PortfolioDialog items={items} />
    </>
  );
}
