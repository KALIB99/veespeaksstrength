import Image from "next/image";
import Link from "next/link";
import { copy } from "@/content/copy";
import { site } from "@/content/site";
import { getPublishedPosts } from "@/lib/posts";
import { formatDate } from "@/lib/utils";
import Countdown from "@/components/fx/Countdown";
import BookCover3D from "@/components/fx/BookCover3D";
import { BotanicalCorner, RimFlower } from "@/components/fx/BotanicalBg";
import GraceCircleForm from "@/components/site/GraceCircleForm";

export default async function HomePage() {
  const latestPosts = (await getPublishedPosts()).slice(0, 3);

  return (
    <>
      <section className="memoir-hero">
        <div className="memoir-landscape">
          <Image src="/story/field.webp" alt="" fill priority sizes="(min-width: 768px) 70vw, 100vw" />
        </div>
        <BotanicalCorner position="bottom-left" className="hero-bloom" />
        <div className="story-width relative">
          <p className="story-label text-terracotta-deep">A memoir by {site.author}</p>
          <h1 className="display">
            {copy.home.headlineLead}{" "}
            <em className="relative inline-block text-terracotta">
              {copy.home.headlineEnd}
              <svg aria-hidden="true" viewBox="0 0 320 24" className="absolute -bottom-[0.18em] left-0 w-full">
                <path d="M3 18Q132 -7 316 10Q178 1 3 21Z" fill="currentColor" opacity=".52" />
                <path d="M25 21Q134 1 262 10" fill="none" stroke="currentColor" opacity=".55" />
              </svg>
            </em>
          </h1>
          <p className="hero-intro">{copy.home.subhead}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 sm:gap-x-9">
            <a href="#story" className="btn btn-pill btn-terracotta">
              Read my story <span aria-hidden="true">↓</span>
            </a>
            <Link href="/book" className="ink-link">Explore the book</Link>
          </div>
        </div>
      </section>

      <section id="launch" className="launch-band" aria-label="Book launch">
        <div className="story-width launch-row">
          <div className="flex items-center gap-3">
            <RimFlower className="shrink-0" />
            <div>
              <h2 className="story-label text-petal">Book launch</h2>
              <time dateTime={site.launchDate} className="display text-2xl italic">{site.releaseDate}</time>
            </div>
          </div>
          <Countdown variant="eyebrow" />
          <div className="launch-signup">
            <p className="mb-2 text-base text-linen">{copy.home.emailNote}</p>
            <GraceCircleForm source="home" theme="dark" />
          </div>
        </div>
      </section>

      <article id="story" aria-label="Pauline’s story" className="story-width story-spreads">
        {copy.home.story.map((part, index) => (
          <section key={part.image} className="story-spread">
            <div className="story-print">
              <Image src={`/story/${part.image}.webp`} alt={part.alt} fill sizes="(min-width: 768px) 42vw, 90vw" />
            </div>
            <div>
              <p className="story-label text-terracotta-deep">My story &nbsp; / &nbsp; 0{index + 1}</p>
              <h2 className="display mt-4 text-4xl lg:text-5xl">{part.title}</h2>
              {part.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-5 text-lg leading-relaxed text-bark lg:text-xl">{paragraph}</p>
              ))}
              {index === copy.home.story.length - 1 && (
                <Link href="/about" className="ink-link mt-6">Meet Pauline</Link>
              )}
            </div>
          </section>
        ))}
        <figure className="mx-auto max-w-3xl text-center">
          <RimFlower className="mx-auto mb-6" />
          <blockquote className="display text-3xl italic text-rosewood sm:text-5xl">
            &ldquo;{copy.about.pullQuote}&rdquo;
          </blockquote>
          <figcaption className="hand mt-7 text-2xl text-terracotta">{copy.about.pullQuoteAttrib}</figcaption>
        </figure>
      </article>

      <section className="warm-sand relative overflow-hidden py-16 sm:py-24">
        <BotanicalCorner position="bottom-left" />
        <div className="story-width relative grid items-center gap-10 md:grid-cols-[2fr_3fr] md:gap-16">
          <BookCover3D />
          <div>
            <p className="story-label text-terracotta-deep">{copy.book.eyebrow}</p>
            <h2 className="display mt-5 text-3xl italic text-rosewood lg:text-5xl">{copy.book.title}</h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-bark">{copy.book.intro}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link href="/book" className="btn btn-terracotta btn-pill">Inside the memoir</Link>
              <Link href="/28-days" className="ink-link">The 28-day series</Link>
            </div>
          </div>
        </div>
      </section>

      {/* NOTES FROM GRACE — JOURNAL PREVIEW */}
      {latestPosts.length > 0 && (
        <section className="story-width grid items-center gap-10 py-16 md:grid-cols-[3fr_2fr] lg:gap-24 lg:py-28">
          <div>
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="mono text-[10.5px] uppercase tracking-[0.24em] text-terracotta mb-3">
                  Journal
                </p>
                <h2 className="display text-4xl sm:text-5xl text-walnut">
                  Notes from Grace
                </h2>
              </div>
              <Link href="/journal" className="ink-link">
                All notes
              </Link>
            </div>

            <div className="divide-y divide-walnut/15 border-y border-walnut/15">
              {latestPosts.map((post) => (
                <Link
                  key={post.id}
                  href={`/journal/${post.slug}`}
                  className="group flex items-center justify-between gap-5 py-6"
                >
                  <div>
                    <div className="mono text-[10px] uppercase tracking-[0.18em] text-bark flex items-center gap-2.5">
                      {post.published_at && <span>{formatDate(post.published_at)}</span>}
                      <span>·</span>
                      <span>{post.reading_minutes} min</span>
                    </div>
                    <h3 className="display text-2xl text-walnut group-hover:text-terracotta transition-colors mt-3 leading-snug">
                      {post.title}
                    </h3>
                    {post.excerpt && (
                      <p className="mt-3 text-bark text-base leading-relaxed">
                        {post.excerpt}
                      </p>
                    )}
                  </div>
                  <span aria-hidden="true" className="text-2xl text-terracotta">↗</span>
                </Link>
              ))}
            </div>
          </div>
          <Image src="/story/flowers.webp" alt="Pressed flowers between book pages" width={1080} height={1360}
            sizes="40vw" className="hidden w-full rounded-t-full md:block" />
        </section>
      )}

      <section className="launch-band relative py-20 sm:py-28 overflow-hidden">
        <BotanicalCorner position="top-left" tone="light" className="opacity-[0.08]" />
        <div className="story-width relative">
          <div className="grid gap-12 md:grid-cols-2 lg:gap-24">
            <div>
              <p className="mono text-[10.5px] uppercase tracking-[0.24em] text-petal mb-4">
                {copy.causes.eyebrow}
              </p>
              <h2 className="display text-4xl sm:text-5xl text-cream leading-[1.08]">
                {copy.causes.title}
              </h2>
              <p className="mt-6 text-linen/80 text-lg leading-relaxed">
                {copy.causes.intro}
              </p>
              <Link href="/causes" className="ink-link mt-6">How the proceeds help</Link>
            </div>

            <div className="divide-y divide-linen/20 border-y border-linen/20 self-center">
              {site.causes.map((c) => (
                <div key={c.name} className="py-6">
                  <h3 className="display text-2xl text-cream">{c.name}</h3>
                  <p className="mt-3 text-linen/85 leading-relaxed">{c.blurb}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="sunlit-linen px-6 pt-20 pb-28 text-center">
        <h2 className="display text-4xl italic text-rosewood sm:text-5xl">A letter on launch day</h2>
        <p className="mx-auto mb-6 mt-5 text-lg text-bark">{copy.home.emailNote}</p>
        <div className="mx-auto max-w-xl">
          <GraceCircleForm source="home-footer" />
        </div>
        <Link href="/launch-team" className="ink-link mt-7">Join the launch team</Link>
      </section>
    </>
  );
}
