"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { MobileMenu } from "@/components/ui/mobile-menu";
import type { NavLink } from "@/lib/site-data";

interface SiteHeaderProps {
  siteName: string;
  links: readonly NavLink[];
  transparentOnTop?: boolean;
}

export function SiteHeader({
  siteName,
  links,
  transparentOnTop = false,
}: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(!transparentOnTop);

  useEffect(() => {
    if (!transparentOnTop) {
      setScrolled(true);
      return;
    }

    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [transparentOnTop]);

  const overDark = transparentOnTop && !scrolled;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        overDark
          ? "border-b border-transparent bg-transparent text-paper"
          : "border-b border-ink/10 bg-paper text-ink"
      }`}
    >
      <div className="container-site relative flex h-[4.5rem] items-center justify-between gap-6">
        <Link
          href="/"
          className={`font-heading text-[1.375rem] font-normal tracking-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
            overDark ? "text-paper hover:text-sand" : "text-ink hover:text-accent"
          }`}
        >
          {siteName}
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-7">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                    overDark
                      ? "text-paper/85 hover:text-paper"
                      : "text-ink/80 hover:text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="/#planner"
            className={`inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
              overDark
                ? "border border-paper/50 text-paper hover:bg-paper hover:text-ink"
                : "bg-ink text-paper hover:bg-accent"
            }`}
          >
            Sketch your night
          </Link>
        </nav>

        <MobileMenu
          links={links}
          ctaLabel="Sketch your night"
          ctaHref="/#planner"
          light={overDark}
        />
      </div>
    </header>
  );
}
