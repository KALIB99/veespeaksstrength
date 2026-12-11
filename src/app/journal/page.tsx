import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedPosts } from "@/lib/posts";
import { formatDate } from "@/lib/utils";
import StoryIntro from "@/components/site/StoryIntro";

export const metadata: Metadata = {
  title: "Notes from Grace",
  description:
    "Reflections, letters, and devotionals from Varaidzo Pauline Chigumbu on the road to God's Grace."
};

export const dynamic = "force-dynamic";

export default async function JournalPage({
  searchParams
}: {
  searchParams: Promise<{ tag?: string }>;
}) {
  const { tag } = await searchParams;
  const allPosts = await getPublishedPosts();
  const posts = tag ? allPosts.filter((p) => p.tags.includes(tag)) : allPosts;

  const allTags = Array.from(new Set(allPosts.flatMap((p) => p.tags))).sort();
  const [featured, ...rest] = posts;

  return (
    <>
      <StoryIntro photo="flowers" label="Pauline’s journal" title={<>Notes from <em className="text-terracotta">Grace</em></>}>
        <p className="max-w-md text-xl leading-relaxed text-bark">
          Letters to my younger self, prayers for my son, and the things I’m still learning about faith.
        </p>
      </StoryIntro>
      <section className="bg-linen px-5 sm:px-8 py-14 sm:py-20">
        <div className="mx-auto max-w-5xl">
          {allTags.length > 0 && (
            <div className="mb-9 flex flex-wrap gap-2">
              <Link
                href="/journal"
                className={`mono text-[10px] uppercase tracking-[0.18em] px-3.5 py-1.5 rounded-[3px] border transition-colors ${
                  !tag
                    ? "border-terracotta bg-terracotta text-cream"
                    : "border-walnut/18 bg-cream/60 text-bark hover:border-terracotta"
                }`}
              >
                All
              </Link>
              {allTags.map((t) => (
                <Link
                  key={t}
                  href={`/journal?tag=${encodeURIComponent(t)}`}
                  className={`mono text-[10px] uppercase tracking-[0.18em] px-3.5 py-1.5 rounded-[3px] border transition-colors ${
                    tag === t
                      ? "border-terracotta bg-terracotta text-cream"
                      : "border-walnut/18 bg-cream/60 text-bark hover:border-terracotta"
                  }`}
                >
                  #{t}
                </Link>
              ))}
            </div>
          )}
          {!featured ? (
            <p className="text-bark italic">
              New notes are on the way. Join the Grace Circle to be notified when the first letter is published.
            </p>
          ) : (
            <>
              <article className="border-y border-walnut/15 py-10">
                <div className="flex flex-wrap items-center gap-3 mono text-[10px] uppercase tracking-[0.2em] text-sage">
                  <span>Featured Note</span>
                  {featured.published_at && <span>· {formatDate(featured.published_at)}</span>}
                  <span>· {featured.reading_minutes} min read</span>
                </div>
                <Link href={`/journal/${featured.slug}`} className="block mt-4 group">
                  <h2 className="display text-3xl sm:text-5xl text-walnut group-hover:text-terracotta transition-colors">
                    {featured.title}
                  </h2>
                </Link>
                {featured.excerpt && (
                  <p className="mt-4 text-lg text-bark max-w-2xl leading-relaxed">
                    {featured.excerpt}
                  </p>
                )}
                <Link href={`/journal/${featured.slug}`} className="btn btn-terracotta mt-8">
                  Read Note →
                </Link>
              </article>

              {rest.length > 0 && (
                <div className="grid gap-x-12 md:grid-cols-2">
                  {rest.map((post) => (
                    <article
                      key={post.id}
                      className="border-b border-walnut/15 py-9 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center gap-2.5 mono text-[10px] uppercase tracking-[0.18em] text-bark">
                          {post.published_at && <span>{formatDate(post.published_at)}</span>}
                          <span>·</span>
                          <span>{post.reading_minutes} min read</span>
                        </div>
                        <Link href={`/journal/${post.slug}`} className="block mt-3 group">
                          <h3 className="display text-2xl sm:text-3xl text-walnut group-hover:text-terracotta transition-colors">
                            {post.title}
                          </h3>
                        </Link>
                        {post.excerpt && (
                          <p className="mt-3 text-bark leading-relaxed">{post.excerpt}</p>
                        )}
                      </div>
                      <div className="mt-6 pt-4 border-t border-walnut/10 flex items-center justify-between">
                        <div className="flex flex-wrap gap-2">
                          {post.tags.map((t) => (
                            <span key={t} className="mono text-[10px] text-sage">
                              #{t}
                            </span>
                          ))}
                        </div>
                        <Link
                          href={`/journal/${post.slug}`}
                          className="mono text-[10px] uppercase tracking-[0.18em] text-terracotta hover:text-walnut"
                        >
                          Read →
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
