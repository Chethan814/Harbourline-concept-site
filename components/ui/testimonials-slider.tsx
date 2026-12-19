"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Testimonial } from "@/lib/site-data";

interface TestimonialsSliderProps {
  items: readonly Testimonial[];
}

export function TestimonialsSlider({ items }: TestimonialsSliderProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % items.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [paused, items.length]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="mx-auto max-w-3xl text-center"
    >
      <div className="relative grid">
        {items.map((item, i) => {
          const active = i === index;
          return (
            <figure
              key={item.author}
              aria-hidden={!active}
              className={`col-start-1 row-start-1 flex flex-col items-center transition-opacity duration-700 ease-in-out ${
                active ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <blockquote className="font-heading text-2xl leading-[1.35] font-normal text-ink sm:text-3xl lg:text-[2.125rem]">
                “{item.quote}”
              </blockquote>

              <figcaption className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
                <div className="h-12 w-12 overflow-hidden rounded-full bg-sand">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    width={96}
                    height={96}
                    sizes="48px"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="text-center sm:text-left">
                  <p className="text-sm font-medium text-ink">{item.author}</p>
                  <p className="text-sm text-muted">{item.eventType}</p>
                </div>
              </figcaption>
            </figure>
          );
        })}
      </div>

      <div
        role="tablist"
        aria-label="Choose a testimonial"
        className="mt-10 flex items-center justify-center gap-3"
      >
        {items.map((item, i) => {
          const active = i === index;
          return (
            <button
              key={item.author}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={`Read note from ${item.author}`}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                active ? "w-8 bg-ink" : "w-3 bg-ink/25 hover:bg-ink/50"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
