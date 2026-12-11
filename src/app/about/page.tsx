import type { Metadata } from "next";
import Link from "next/link";
import { copy } from "@/content/copy";
import StoryIntro from "@/components/site/StoryIntro";
import { RimFlower } from "@/components/fx/BotanicalBg";

export const metadata: Metadata = {
  title: "About Pauline",
  description:
    "Meet Varaidzo Pauline Chigumbu, a mother, Chartered Accountant, faith-filled speaker and memoirist."
};

export default function AboutPage() {
  return (
    <>
      <StoryIntro photo="writing" label={copy.about.eyebrow} title={copy.about.title}>
        <blockquote className="max-w-lg text-2xl italic leading-snug text-rosewood sm:text-3xl">
          &ldquo;{copy.about.pullQuote}&rdquo;
        </blockquote>
      </StoryIntro>
      <article className="story-width py-16 sm:py-24">
        <div className="mx-auto max-w-2xl space-y-6 text-xl text-walnut/90">
          <RimFlower />
          <h2 className="display text-3xl italic text-terracotta-deep">Dear reader,</h2>
          {copy.about.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <p className="hand pt-3 text-2xl text-terracotta">{copy.about.pullQuoteAttrib}</p>
          <div className="flex flex-wrap items-center gap-6 pt-6">
            <Link href="/book" className="btn btn-terracotta">Explore the book</Link>
            <Link href="/journal" className="ink-link">Notes from Grace</Link>
          </div>
        </div>
      </article>
    </>
  );
}
