"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Desktop-only cursor dot. Nothing is rendered on touch screens or with
 * reduced motion, so phones never pay for the blend-mode layer.
 */
export function CursorDot() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    setEnabled(fine.matches && !reduced.matches);
  }, []);

  useEffect(() => {
    const dot = dotRef.current;
    if (!enabled || !dot) return;

    let raf = 0;
    let tx = -100;
    let ty = -100;
    let x = -100;
    let y = -100;
    let active = false;

    const tick = () => {
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      dot.style.transform = `translate3d(${x - dot.offsetWidth / 2}px, ${y - dot.offsetHeight / 2}px, 0)`;
      raf =
        Math.abs(tx - x) > 0.2 || Math.abs(ty - y) > 0.2
          ? requestAnimationFrame(tick)
          : 0;
    };

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!active) {
        active = true;
        x = tx;
        y = ty;
        dot.dataset.active = "true";
      }
      const target = e.target as HTMLElement | null;
      dot.dataset.hover = String(
        Boolean(target?.closest("a, button, input, textarea, [data-cursor]"))
      );
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onLeave = () => {
      active = false;
      dot.dataset.active = "false";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled) return null;
  return <div ref={dotRef} aria-hidden="true" className="cursor-dot" />;
}
