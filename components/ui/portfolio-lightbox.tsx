"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import type { PortfolioItem } from "@/lib/site-data";

interface PortfolioLightboxProps {
  items: readonly PortfolioItem[];
}

export function PortfolioDialog({ items }: PortfolioLightboxProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const prev = useCallback(() => {
    setActiveIndex((i) =>
      i === null ? null : (i - 1 + items.length) % items.length
    );
  }, [items.length]);
  const next = useCallback(() => {
    setActiveIndex((i) => (i === null ? null : (i + 1) % items.length));
  }, [items.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIndex, close, prev, next]);



  // The grid is server-rendered; open the dialog from any [data-portfolio-index] click.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-portfolio-index]"
      );
      if (el) setActiveIndex(Number(el.dataset.portfolioIndex));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const active = activeIndex === null ? null : items[activeIndex];

  return (
    <>
      {active && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={close}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/92 p-4 backdrop-blur-xs sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="page-enter relative flex w-full max-w-4xl flex-col overflow-hidden bg-paper text-ink"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-ink/75 text-paper transition-colors hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>

            <div className="relative flex max-h-[70vh] w-full items-center justify-center bg-ink">
              <Image
                src={active.image}
                alt={active.alt}
                width={active.width}
                height={active.height}
                sizes="(min-width: 1024px) 896px, 95vw"
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>

            <div className="flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center sm:px-8">
              <div>
                <p className="caption">
                  {active.category} · {active.location} · {active.guests}
                </p>
                <h3 className="mt-1 font-heading text-2xl font-normal tracking-tight text-ink">
                  {active.title}
                </h3>
                <p className="mt-1 text-sm text-muted">{active.detail}</p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <span className="mr-2 text-xs text-muted tabular-nums">
                  {activeIndex + 1} / {items.length}
                </span>
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous event"
                  className="inline-flex h-10 w-10 items-center justify-center border border-ink/20 text-ink transition-colors hover:border-ink hover:bg-sand/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d="M15 6l-6 6 6 6" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next event"
                  className="inline-flex h-10 w-10 items-center justify-center border border-ink/20 text-ink transition-colors hover:border-ink hover:bg-sand/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d="M9 6l6 6-6 6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
