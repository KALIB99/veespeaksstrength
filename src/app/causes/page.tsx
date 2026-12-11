import type { Metadata } from "next";
import Link from "next/link";
import { copy } from "@/content/copy";
import { site } from "@/content/site";
import StoryIntro from "@/components/site/StoryIntro";

export const metadata: Metadata = {
  title: "Causes",
  description:
    "Proceeds from God's Grace support the Okanti Foundation and Gender-Based Violence Response."
};

export default function CausesPage() {
  return (
    <>
      <StoryIntro photo="corridor" label={copy.causes.eyebrow} title={copy.causes.title}>
        <p className="max-w-xl text-xl leading-relaxed text-bark">{copy.causes.intro}</p>
      </StoryIntro>

      <section className="warm-sand px-5 sm:px-8 py-20 sm:py-28">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-8 md:grid-cols-2">
            {site.causes.map((c, idx) => (
              <article
                key={c.name}
                className="border-y border-walnut/15 py-8 flex flex-col justify-between"
              >
                <div>
                  <span className="mono text-[10px] uppercase tracking-[0.22em] text-terracotta">
                    0{idx + 1} · Supported Cause
                  </span>
                  <h2 className="display text-3xl text-walnut mt-3">{c.name}</h2>
                  <p className="mt-4 text-bark text-lg leading-relaxed">{c.blurb}</p>
                </div>
                {c.url !== "#" && (
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline mt-8 self-start"
                  >
                    Visit Foundation →
                  </a>
                )}
              </article>
            ))}
          </div>

          <div className="mt-16 text-center max-w-2xl mx-auto">
            <p className="hand text-2xl sm:text-3xl text-rosewood">
              {copy.causes.closing}
            </p>
            <div className="mt-10 flex justify-center gap-3 flex-wrap">
              <Link href="/book#waitlist" className="btn btn-terracotta">
                Join the Book Waitlist
              </Link>
              <Link href="/contact" className="btn btn-outline">
                Partner on a Cause
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
