"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Props = {
  children: React.ReactNode;
  className?: string;
  /** target background color (CSS var name or hex) at the end of the section */
  to?: string;
  /** target text color at the end */
  toText?: string;
};

/**
 * A wrapper section that transitions the page background from ink-dark to a
 * warmer/lighter colour as the user scrolls through it. The "dark to light"
 * story beat. Respects reduced motion (no transition, just sets the end state).
 */
export default function DarkToLight({ children, className = "", to = "var(--color-parchment)", toText = "var(--color-ink)" }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reduce) {
        gsap.set(el, { backgroundColor: to, color: toText });
        return;
      }

      const trigger = ScrollTrigger.create({
        trigger: el,
        start: "top 60%",
        end: "bottom 40%",
        scrub: true,
        onUpdate: (self) => {
          gsap.set(el, {
            backgroundColor: self.progress > 0.5 ? to : "var(--color-ink)",
            color: self.progress > 0.5 ? toText : "var(--color-parchment)"
          });
        }
      });

      return () => trigger.kill();
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className} style={{ backgroundColor: "var(--color-ink)", color: "var(--color-parchment)" }}>
      {children}
    </div>
  );
}