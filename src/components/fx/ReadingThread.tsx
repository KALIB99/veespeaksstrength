"use client";

import { useEffect, useState } from "react";

/** Gold kintsugi reading progress thread along the left edge of a journal post. */
export default function ReadingThread() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      if (total <= 0) return setPct(0);
      setPct(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="reading-thread"
      style={{ height: `${pct}vh` }}
      aria-hidden="true"
    />
  );
}
