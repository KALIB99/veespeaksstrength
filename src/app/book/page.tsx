import type { Metadata } from "next";
import { copy } from "@/content/copy";
import SplitReveal from "@/components/fx/SplitReveal";
import BookCover3D from "@/components/fx/BookCover3D";
import Countdown from "@/components/fx/Countdown";
import { BotanicalCorner } from "@/components/fx/BotanicalBg";
import GraceCircleForm from "@/components/site/GraceCircleForm";

export const metadata: Metadata = {
  title: "The Book",
  description: `${copy.book.title}. ${copy.book.releaseLabel}.`
};

export default function BookPage() {
  return (
    <>
      <section className="sunlit-linen relative px-5 sm:px-8 pt-32 pb-20 overflow-hidden">
        <BotanicalCorner position="top-right" tone="sage" />
        <div className="relative mx-auto max-w-6xl grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="story-label text-terracotta-deep mb-5">
              {copy.book.eyebrow} · {copy.book.releaseLabel}
            </p>
            <SplitReveal
              as="h1"
              immediate
              className="display text-balance text-4xl sm:text-5xl text-walnut"
              stagger={0.03}
              accentWords={["grace", "through"]}
            >
              {copy.book.title}
            </SplitReveal>
            <p className="mt-5 text-xl sm:text-2xl text-rosewood italic">
              {copy.book.tagline}
            </p>
            <p className="mt-7 text-lg text-bark max-w-xl leading-relaxed">
              {copy.book.intro}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Countdown theme="light" />
              <a href="#waitlist" className="ink-link">{copy.book.waitlistCta}</a>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <BookCover3D size="lg" />
          </div>
        </div>
      </section>

      <section className="warm-sand px-5 sm:px-8 py-20 sm:py-28">
        <div className="mx-auto max-w-4xl">
          <p className="mono text-[10.5px] uppercase tracking-[0.24em] text-sage mb-3">
            {copy.book.sharesHeading}
          </p>
          <ol className="mt-8 divide-y divide-walnut/12 border-y border-walnut/12">
            {copy.book.shares.map((s, i) => (
              <li key={i} className="grid grid-cols-[auto_1fr] gap-6 py-7 items-baseline">
                <span className="display text-4xl text-terracotta">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-xl text-walnut/90 leading-relaxed">{s}</p>
              </li>
            ))}
          </ol>

          <p className="hand text-2xl sm:text-3xl text-rosewood mt-12">
            {copy.book.closing}
          </p>

          <div id="waitlist" className="mt-16 scroll-mt-24 border-t border-walnut/20 pt-10">
            <p className="mono text-[10px] uppercase tracking-[0.22em] text-sage mb-2">
              {copy.book.preordersLabel}
            </p>
            <h2 className="display text-3xl text-walnut mb-6">
              {copy.book.releaseLabel}
            </h2>
            <div className="max-w-xl">
              <GraceCircleForm source="book" theme="light" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
