"use client";

import { useEffect, useRef, useState } from "react";

interface HeroVideoProps {
  webm: string;
  mp4: string;
  poster: string;
}

/**
 * Background video that stays off the critical path:
 * - nothing is rendered or fetched until the page has fully loaded and the
 *   browser is idle, so the poster image (rendered by the parent) is the LCP;
 * - skipped on small screens, Save-Data and prefers-reduced-motion, where the
 *   poster image simply stays;
 * - paused while scrolled out of view, and when reduced motion is switched on.
 */
export function HeroVideo({ webm, mp4, poster }: HeroVideoProps) {
  const [enabled, setEnabled] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const wide = matchMedia("(min-width: 768px)");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const saveData =
      (navigator as Navigator & { connection?: { saveData?: boolean } })
        .connection?.saveData === true;
    if (!wide.matches || reduced.matches || saveData) return;

    let idleId: number | undefined;
    let timer: number | undefined;
    const start = () => {
      const w = window as Window & {
        requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
      };
      if (w.requestIdleCallback) {
        idleId = w.requestIdleCallback(() => setEnabled(true), { timeout: 2500 });
      } else {
        timer = window.setTimeout(() => setEnabled(true), 1200);
      }
    };

    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    return () => {
      window.removeEventListener("load", start);
      if (timer) clearTimeout(timer);
      const w = window as Window & { cancelIdleCallback?: (id: number) => void };
      if (idleId && w.cancelIdleCallback) w.cancelIdleCallback(idleId);
    };
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!enabled || !video) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const tryPlay = () => {
      if (!reduced.matches) video.play().catch(() => {});
    };

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) tryPlay();
      else video.pause();
    });
    io.observe(video);

    const onMotionChange = () => (reduced.matches ? video.pause() : tryPlay());
    reduced.addEventListener("change", onMotionChange);

    return () => {
      io.disconnect();
      reduced.removeEventListener("change", onMotionChange);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="auto"
      poster={poster}
      aria-hidden="true"
      tabIndex={-1}
      onPlaying={(e) => (e.currentTarget.dataset.playing = "true")}
      className="hero-video absolute inset-0 h-full w-full object-cover object-center"
    >
      <source src={webm} type="video/webm" />
      <source src={mp4} type="video/mp4" />
    </video>
  );
}
