"use client";

import { useEffect, useState } from "react";
import { launchDateMs } from "@/content/site";

function diff(ms: number) {
  const clamped = Math.max(0, ms);
  const days = Math.floor(clamped / 86400000);
  const hours = Math.floor((clamped % 86400000) / 3600000);
  const minutes = Math.floor((clamped % 3600000) / 60000);
  const seconds = Math.floor((clamped % 60000) / 1000);
  return { days, hours, minutes, seconds };
}

export default function Countdown({
  className = "",
  theme = "light",
  variant = "panel"
}: {
  className?: string;
  theme?: "light" | "dark";
  variant?: "panel" | "eyebrow";
}) {
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => {
      const left = launchDateMs - Date.now();
      setRemaining(left);
      if (left <= 0) clearInterval(id);
    };
    const id = setInterval(tick, 1000);
    tick();
    return () => clearInterval(id);
  }, []);

  if (remaining === null) {
    return (
      <div
        className={`h-[4.5rem] w-full max-w-sm ${className}`}
        aria-hidden="true"
      />
    );
  }

  if (remaining <= 0) {
    return (
      <div className={`mono text-xs uppercase tracking-[0.22em] ${className}`}>
        Now available
      </div>
    );
  }

  const { days, hours, minutes, seconds } = diff(remaining);
  const cells = [
    { label: "Days", value: days },
    { label: "Hours", value: hours },
    { label: "Min", value: minutes },
    { label: "Sec", value: seconds }
  ];

  const isDark = theme === "dark";

  if (variant === "eyebrow") {
    return (
      <div
        className={`grid w-full max-w-sm grid-cols-4 gap-2 ${className}`}
        role="timer"
        aria-label="Time until the book launches"
      >
        {cells.map((c) => (
          <div
            key={c.label}
            className="flex flex-col items-center rounded-[4px] border border-petal/25 bg-cream/10 py-2.5"
          >
            <span className="display text-[1.65rem] sm:text-3xl tabular-nums text-cream">
              {String(c.value).padStart(2, "0")}
            </span>
            <span className="mono mt-1 text-[10px] uppercase text-petal">
              {c.label === "Hours" ? "hrs" : c.label}
            </span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className={`grid w-full max-w-sm grid-cols-4 divide-x rounded-[4px] border ${
        isDark
          ? "divide-linen/15 border-linen/20 bg-walnut/50 text-linen"
          : "divide-walnut/12 border-walnut/15 bg-cream/90 text-walnut shadow-[0_8px_24px_-16px_rgba(44,34,30,0.2)]"
      } ${className}`}
      role="timer"
      aria-label="Time until the book launches"
    >
      {cells.map((c) => (
        <div key={c.label} className="px-2 sm:px-5 py-2.5 sm:py-3 flex flex-col items-center min-w-0">
          <span
            className={`display text-xl sm:text-3xl tabular-nums ${
              isDark ? "text-petal" : "text-terracotta"
            }`}
          >
            {String(c.value).padStart(2, "0")}
          </span>
          <span className="mono text-[9px] uppercase tracking-[0.2em] opacity-65 mt-1">
            {c.label}
          </span>
        </div>
      ))}
    </div>
  );
}
