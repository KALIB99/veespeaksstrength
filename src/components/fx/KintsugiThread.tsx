"use client";

import { useEffect, useState } from "react";

/**
 * Refined hairline kintsugi gold rail fixed to the far left margin on wide
 * screens (never overlaps copy). Tracks vertical scroll progress with a warm
 * molten-gold bead.
 */
export default function KintsugiThread() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      if (total <= 0) return setPct(0);
      setPct(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-5 top-24 bottom-12 z-30 hidden xl:flex flex-col items-center"
    >
      <div className="relative w-px flex-1 bg-ochre/15">
        <div
          className="absolute top-0 left-0 w-px bg-gradient-to-b from-ochre-bright via-ochre to-clay transition-[height] duration-100"
          style={{ height: `${pct}%` }}
        />
        <span
          className="absolute -left-[3px] h-[7px] w-[7px] rounded-full bg-ochre-bright shadow-[0_0_12px_rgba(229,190,115,0.9)] transition-[top] duration-100"
          style={{ top: `calc(${pct}% - 3px)` }}
        />
      </div>
    </div>
  );
}

/**
 * Horizontal kintsugi pottery fracture seam — used between editorial sections.
 */
export function KintsugiDivider({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`w-full overflow-hidden ${className}`}>
      <svg
        viewBox="0 0 1200 36"
        fill="none"
        preserveAspectRatio="none"
        className="w-full h-7"
      >
        <defs>
          <linearGradient id="kintsugiGold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#cfa049" stopOpacity="0" />
            <stop offset="18%" stopColor="#cfa049" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#f3d69a" stopOpacity="0.95" />
            <stop offset="82%" stopColor="#cfa049" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#cfa049" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 18 L180 18 L225 14 L265 21 L340 17 L410 19 L465 11 L520 22 L590 15 L650 20 L735 13 L810 19 L890 16 L965 21 L1040 17 L1200 18"
          stroke="url(#kintsugiGold)"
          strokeWidth="1.25"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M465 11 L490 4 M590 15 L615 28 M735 13 L760 6"
          stroke="#e5be73"
          strokeOpacity="0.45"
          strokeWidth="0.9"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
