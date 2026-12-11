"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { copy } from "@/content/copy";
import { RimFlower } from "@/components/fx/BotanicalBg";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-28 transition-opacity duration-300 ${
          scrolled || open ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "linear-gradient(to bottom, #f7f1e8 0%, rgba(247,241,232,0.92) 42%, rgba(247,241,232,0) 100%)"
        }}
      />
      <div className="story-width relative flex h-20 items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-2.5 group"
          onClick={() => setOpen(false)}
        >
          <RimFlower className="-rotate-12" />
          <span className="display text-2xl text-walnut group-hover:text-terracotta transition-colors">
            God&apos;s <em>Grace</em>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-5 xl:gap-8">
          {copy.nav.filter((n) => n.href !== "/launch-team").map((n) => {
            const active =
              n.href === "/" ? pathname === "/" : pathname?.startsWith(n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={active ? "page" : undefined}
                className={`text-base py-1 transition-colors relative ${
                  active
                    ? "text-terracotta-deep font-medium"
                    : "text-walnut hover:text-terracotta-deep"
                }`}
              >
                {n.label}
                {active && (
                  <span className="absolute left-0 right-0 -bottom-[1px] h-[1.5px] bg-terracotta" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/launch-team"
            className="hidden lg:inline-flex text-base border border-terracotta-deep/45 bg-cream/65 text-terracotta-deep px-5 py-1.5 rounded-full hover:bg-terracotta-deep hover:text-cream transition-colors"
          >
            Join launch team
          </Link>

          <button
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden inline-flex items-center gap-2 text-base text-walnut py-2"
          >
            {open ? "Close" : "Menu"}
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              <path d={open ? "M3 3L17 17M3 17L17 3" : "M1 6H19M5 13H19"} stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden max-h-[calc(100dvh-5rem)] overflow-y-auto bg-linen/95 backdrop-blur-sm">
          <nav className="flex flex-col px-6 py-4">
            {copy.nav.map((n) => {
              const active =
                n.href === "/" ? pathname === "/" : pathname?.startsWith(n.href);
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`text-lg py-2 border-b border-walnut/10 ${
                    active ? "text-terracotta font-medium" : "text-walnut/80"
                  }`}
                >
                  {n.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
