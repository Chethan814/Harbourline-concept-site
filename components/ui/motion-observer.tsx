"use client";

import { useEffect } from "react";

export function MotionObserver() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveals = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const wipes = document.querySelectorAll<HTMLElement>("[data-wipe]");
    const timeline = document.querySelector<HTMLElement>("[data-timeline]");

    if (reduced) {
      if (timeline) timeline.style.setProperty("--timeline-p", "1");
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          if (el.hasAttribute("data-wipe")) {
            el.classList.remove("wipe-ready");
            el.classList.add("wipe-in");
          } else {
            el.classList.remove("reveal-ready");
            el.classList.add("reveal-in");
          }
          io.unobserve(el);
        }
      },
      { threshold: 0.14 }
    );

    for (const el of reveals) {
      if (el.getBoundingClientRect().top >= innerHeight) {
        el.classList.add("reveal-ready");
        io.observe(el);
      }
    }

    for (const el of wipes) {
      if (el.getBoundingClientRect().top >= innerHeight * 0.92) {
        el.classList.add("wipe-ready");
        io.observe(el);
      }
    }

    const parallaxEls = document.querySelectorAll<HTMLElement>("[data-parallax]");
    let raf = 0;

    const updateScroll = () => {
      raf = 0;
      const vh = innerHeight;

      for (const el of parallaxEls) {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > vh) continue;
        const progress = (rect.top + rect.height / 2 - vh / 2) / vh;
        const shift = Math.max(-28, Math.min(28, progress * -44));
        el.style.setProperty("--parallax-y", `${shift.toFixed(1)}px`);
      }

      if (timeline) {
        const rect = timeline.getBoundingClientRect();
        const start = vh * 0.85;
        const end = vh * 0.35;
        const p = Math.max(0, Math.min(1, (start - rect.top) / (start - end)));
        timeline.style.setProperty("--timeline-p", p.toFixed(3));
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
