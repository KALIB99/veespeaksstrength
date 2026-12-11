"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

type Props = {
  children: React.ReactNode;
  as?: keyof React.JSX.IntrinsicElements;
  className?: string;
  stagger?: number;
  delay?: number;
  immediate?: boolean;
  /** Words styled with a soft terracotta italic emphasis */
  accentWords?: string[];
  /** Words styled with a muted rosewood underline accent */
  softWords?: string[];
  /** Legacy aliases kept so callers don't break */
  crackWords?: string[];
  goldWords?: string[];
};

/**
 * Calm, editorial word rise using IntersectionObserver + GSAP.
 * Always high-contrast and readable.
 */
export default function SplitReveal({
  children,
  as = "h1",
  className = "",
  stagger = 0.03,
  delay = 0,
  immediate = false,
  accentWords = [],
  softWords = [],
  crackWords = [],
  goldWords = []
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = el.querySelectorAll<HTMLElement>(".sr-unit");
    if (!targets.length) return;

    const play = () => {
      gsap.fromTo(
        targets,
        { y: 10, opacity: 0.25 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          ease: "power2.out",
          stagger,
          delay,
          clearProps: "transform,opacity"
        }
      );
    };

    const rect = el.getBoundingClientRect();
    if (immediate || rect.top < window.innerHeight * 0.98) {
      play();
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          play();
          io.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: "80px 0px 80px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay, immediate, stagger]);

  const Tag = as as keyof React.JSX.IntrinsicElements;
  const allAccent = [...accentWords, ...goldWords];
  const allSoft = [...softWords, ...crackWords];

  function wrap(text: string, keyBase: string) {
    const words = text.split(/(\s+)/);
    return words.map((w, i) => {
      if (/^\s+$/.test(w)) return <span key={`${keyBase}-s${i}`}>{w}</span>;
      const cleaned = w.replace(/[.,!?"'—–-]/g, "").toLowerCase();
      const isAccent = allAccent.some((c) => cleaned === c.toLowerCase());
      const isSoft = allSoft.some((g) => cleaned === g.toLowerCase());

      if (isAccent) {
        return (
          <span
            key={`${keyBase}-w${i}`}
            className="sr-unit inline-block italic text-terracotta"
          >
            {w}
          </span>
        );
      }

      if (isSoft) {
        return (
          <span
            key={`${keyBase}-w${i}`}
            className="sr-unit inline-block text-rosewood underline decoration-petal decoration-2 underline-offset-8"
          >
            {w}
          </span>
        );
      }

      return (
        <span key={`${keyBase}-w${i}`} className="sr-unit inline-block">
          {w}
        </span>
      );
    });
  }

  function process(node: React.ReactNode, keyBase: string): React.ReactNode {
    if (typeof node === "string") return wrap(node, keyBase);
    if (Array.isArray(node)) return node.map((c, i) => process(c, `${keyBase}-${i}`));
    if (node && typeof node === "object" && "props" in (node as any)) {
      const n = node as React.ReactElement<{ children?: React.ReactNode }>;
      return {
        ...n,
        props: { ...n.props, children: process(n.props.children, `${keyBase}-c`) }
      } as React.ReactNode;
    }
    return node;
  }

  return (
    // @ts-expect-error dynamic tag
    <Tag ref={ref as any} className={className}>
      {process(children, "r")}
    </Tag>
  );
}
