"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

/**
 * A 3D book cover that tilts with the cursor, with a light sweep.
 * Reduced-motion: static, no tilt.
 */
export default function BookTilt({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      const onMove = (e: MouseEvent) => {
        const rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        gsap.to(el, {
          rotateY: px * 18,
          rotateX: -py * 14,
          scale: 1.03,
          duration: 0.4,
          ease: "power2.out",
          transformPerspective: 900
        });
        const sweep = el.querySelector(".book-sweep") as HTMLElement | null;
        if (sweep) gsap.set(sweep, { opacity: 0.25 + Math.abs(px) * 0.5, x: px * rect.width });
      };
      const onLeave = () => {
        gsap.to(el, { rotateY: 0, rotateX: 0, scale: 1, duration: 0.6, ease: "power3.out" });
        const sweep = el.querySelector(".book-sweep") as HTMLElement | null;
        if (sweep) gsap.set(sweep, { opacity: 0 });
      };

      el.addEventListener("mousemove", onMove);
      el.addEventListener("mouseleave", onLeave);
      return () => {
        el.removeEventListener("mousemove", onMove);
        el.removeEventListener("mouseleave", onLeave);
      };
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className} style={{ transformStyle: "preserve-3d" }}>
      {children}
      <div
        className="book-sweep pointer-events-none absolute inset-0"
        style={{
          background: "linear-gradient(105deg, transparent 30%, rgba(241,232,216,0.5) 50%, transparent 70%)",
          mixBlendMode: "screen",
          opacity: 0
        }}
      />
    </div>
  );
}