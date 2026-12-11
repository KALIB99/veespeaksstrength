"use client";

import { useMemo, useState } from "react";
import { instagramDays, weeks } from "@/content/instagram-28-days";
import { site, launchDateMs, countdownStartMs } from "@/content/site";
import { BotanicalCorner, BotanicalDivider } from "@/components/fx/BotanicalBg";

function fmtDate(ms: number) {
  return new Date(ms).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

const weekAccents: Record<number, string> = {
  1: "#6e3538",
  2: "#a6533b",
  3: "#8c6d62",
  4: "#5b6b54"
};

export default function TwentyEightDays() {
  const [previewAll, setPreviewAll] = useState(false);

  const unlockedDay = useMemo(() => {
    const now = Date.now();
    if (now >= launchDateMs) return 28;
    const elapsed = Math.floor((now - countdownStartMs) / 86400000) + 1;
    return Math.min(28, Math.max(0, elapsed));
  }, []);

  return (
    <>
      <section className="sunlit-linen relative px-5 sm:px-8 pt-32 pb-16 overflow-hidden">
        <BotanicalCorner position="top-right" tone="earth" />
        <div className="relative mx-auto max-w-6xl flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <p className="mono text-[10.5px] uppercase tracking-[0.24em] text-terracotta mb-5">
              28 Days of Grace · Instagram series
            </p>
            <h1 className="display text-4xl sm:text-6xl text-walnut">
              The road to <span className="italic text-terracotta">{site.releaseDate}</span>
            </h1>
            <p className="mt-5 max-w-2xl text-bark text-lg">
              For 28 days, I’ll share a little of my story. A new reflection opens each day from{" "}
              <span className="text-walnut font-medium">{fmtDate(countdownStartMs)}</span> to{" "}
              <span className="text-walnut font-medium">{fmtDate(launchDateMs - 86400000)}</span>.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setPreviewAll((v) => !v)}
            className="btn btn-outline self-start lg:self-end"
          >
            {previewAll ? "Show Live Lock Schedule" : "Preview All 28 Cards"}
          </button>
        </div>
      </section>

      <BotanicalDivider className="bg-linen" />

      <div className="bg-linen px-5 sm:px-8 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-20">
          {weeks.map((w) => (
            <section key={w.n}>
              <header className="flex flex-wrap items-baseline justify-between gap-3 border-b border-walnut/15 pb-4 mb-8">
                <h2 className="display text-3xl sm:text-4xl text-walnut flex items-baseline gap-3">
                  <span
                    className="mono text-xs uppercase tracking-[0.2em]"
                    style={{ color: weekAccents[w.n] }}
                  >
                    Week 0{w.n}
                  </span>
                  <span>{w.title}</span>
                </h2>
                <span className="mono text-[10px] uppercase tracking-[0.2em] text-bark">
                  Days {(w.n - 1) * 7 + 1}–{w.n * 7}
                </span>
              </header>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {instagramDays
                  .filter((d) => d.week === w.n)
                  .map((d) => {
                    const unlocked = previewAll || d.day <= unlockedDay;
                    const unlockDate = countdownStartMs + (d.day - 1) * 86400000;
                    const accent = weekAccents[w.n];

                    return (
                      <article
                        key={d.day}
                        className={`relative rounded-[4px] border p-7 transition-all ${
                          unlocked
                            ? "border-walnut/12 bg-cream text-walnut shadow-[0_14px_30px_-22px_rgba(44,34,30,0.2)]"
                            : "border-walnut/10 bg-sand/70 text-bark/70"
                        }`}
                      >
                        <div
                          className="absolute top-0 left-0 right-0 h-[3px] rounded-t-[4px]"
                          style={{ backgroundColor: unlocked ? accent : "rgba(44,34,30,0.1)" }}
                        />

                        <div className="flex items-center justify-between mb-5">
                          <span
                            className="mono text-[10px] uppercase tracking-[0.2em] font-medium"
                            style={{ color: unlocked ? accent : undefined }}
                          >
                            Day {String(d.day).padStart(2, "0")}
                          </span>
                          <span className="mono text-[10px] uppercase tracking-[0.18em] opacity-70">
                            {unlocked
                              ? previewAll && d.day > unlockedDay
                                ? "Preview"
                                : "Unlocked"
                              : fmtDate(unlockDate)}
                          </span>
                        </div>

                        {unlocked ? (
                          <>
                            <h3 className="display text-2xl text-walnut leading-snug">{d.hook}</h3>
                            <p className="mt-4 text-bark text-[0.98rem] leading-relaxed">
                              {d.caption}
                            </p>
                            <div className="mt-5 flex flex-wrap gap-2">
                              {d.hashtags.map((h) => (
                                <span
                                  key={h}
                                  className="mono text-[10px]"
                                  style={{ color: accent }}
                                >
                                  #{h}
                                </span>
                              ))}
                            </div>
                            <DayActions day={d} />
                          </>
                        ) : (
                          <div className="flex flex-col items-center justify-center py-10 text-center">
                            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-terracotta/35 bg-cream text-terracotta display text-sm">
                              {d.day}
                            </span>
                            <p className="mono text-[10px] uppercase tracking-[0.2em] mt-4 text-bark">
                              Sealed until {fmtDate(unlockDate)} 2027
                            </p>
                          </div>
                        )}
                      </article>
                    );
                  })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}

function DayActions({
  day
}: {
  day: { hook: string; caption: string; hashtags: string[]; day: number };
}) {
  const [copied, setCopied] = useState(false);
  const fullText = `${day.hook}\n\n${day.caption}\n\n${day.hashtags
    .map((h) => `#${h}`)
    .join(" ")}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const shareUrl = typeof window !== "undefined" ? window.location.href : "";
  const shareText = `${day.hook} — ${day.caption}`;

  return (
    <div className="mt-6 pt-4 border-t border-walnut/10 flex items-center gap-4">
      <button
        onClick={copy}
        className="mono text-[10px] uppercase tracking-[0.16em] text-terracotta hover:text-walnut transition-colors cursor-pointer"
      >
        {copied ? "Copied ✓" : "Copy caption"}
      </button>
      <a
        href={`https://wa.me/?text=${encodeURIComponent(shareText + " " + shareUrl)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mono text-[10px] uppercase tracking-[0.16em] text-bark hover:text-terracotta transition-colors"
      >
        Share WhatsApp →
      </a>
    </div>
  );
}
