import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cleanPostHtml, getAdjacentPosts, getPublishedPostBySlug } from "@/lib/posts";
import { formatDate } from "@/lib/utils";
import { site } from "@/content/site";
import ReadingThread from "@/components/fx/ReadingThread";
import { BotanicalCorner, BotanicalDivider } from "@/components/fx/BotanicalBg";
import ShareButtons from "@/components/site/ShareButtons";
import GraceCircleForm from "@/components/site/GraceCircleForm";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) return { title: "Note not found" };
  return {
    title: post.og_title || post.title,
    description: post.og_description || post.excerpt || undefined,
    openGraph: {
      title: post.og_title || post.title,
      description: post.og_description || post.excerpt || undefined,
      type: "article",
      images: post.cover_url ? [post.cover_url] : undefined
    }
  };
}

export default async function JournalPostPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) notFound();

  const { prev, next } = await getAdjacentPosts(post.published_at);
  const safeHtml = cleanPostHtml(post.content_html);
  const postUrl = `${site.url}/journal/${post.slug}`;

  return (
    <article>
      <ReadingThread />
      <header className="sunlit-linen relative px-5 sm:px-8 pt-32 pb-14 overflow-hidden">
        <BotanicalCorner position="top-right" tone="sage" />
        <div className="relative mx-auto max-w-3xl">
          <Link
            href="/journal"
            className="mono text-[10px] uppercase tracking-[0.2em] text-terracotta hover:text-walnut"
          >
            ← Notes from Grace
          </Link>

          <div className="mt-7 flex flex-wrap items-center gap-3 mono text-[10px] uppercase tracking-[0.2em] text-bark">
            {post.published_at && <span>{formatDate(post.published_at)}</span>}
            <span>·</span>
            <span>{post.reading_minutes} min read</span>
          </div>

          <h1 className="display text-4xl sm:text-6xl text-walnut mt-4 leading-[1.06]">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="mt-5 text-xl text-bark italic leading-relaxed">
              {post.excerpt}
            </p>
          )}

          {post.tags.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {post.tags.map((t) => (
                <Link
                  key={t}
                  href={`/journal?tag=${encodeURIComponent(t)}`}
                  className="mono text-[10px] text-sage hover:text-terracotta"
                >
                  #{t}
                </Link>
              ))}
            </div>
          )}
        </div>
      </header>

      <BotanicalDivider className="bg-linen" />

      <div className="bg-linen px-5 sm:px-8 py-14 sm:py-20">
        <div className="mx-auto max-w-3xl">
          {post.cover_url && (
            <img
              src={post.cover_url}
              alt={post.title}
              className="mb-12 w-full max-h-[460px] object-cover rounded-[4px] border border-walnut/12"
            />
          )}

          <div
            className="space-y-6 text-lg sm:text-[1.2rem] text-walnut/90 leading-[1.85] [&_h2]:display [&_h2]:text-3xl [&_h2]:text-walnut [&_h2]:mt-12 [&_h3]:display [&_h3]:text-2xl [&_h3]:text-walnut [&_h3]:mt-9 [&_blockquote]:border-l-2 [&_blockquote]:border-terracotta [&_blockquote]:pl-6 [&_blockquote]:italic [&_blockquote]:text-rosewood [&_blockquote]:text-2xl [&_blockquote]:my-9 [&_a]:text-terracotta [&_a]:underline [&>p:first-of-type]:drop-cap"
            dangerouslySetInnerHTML={{ __html: safeHtml }}
          />

          <div className="mt-14 pt-8 border-t border-walnut/12 text-walnut">
            <ShareButtons title={post.title} url={postUrl} />
          </div>

          {(prev || next) && (
            <nav className="mt-12 pt-8 border-t border-walnut/12 grid sm:grid-cols-2 gap-6">
              <div>
                {prev && (
                  <Link href={`/journal/${prev.slug}`} className="group block">
                    <span className="mono text-[10px] uppercase tracking-[0.18em] text-bark">
                      ← Previous
                    </span>
                    <p className="display text-xl text-walnut group-hover:text-terracotta mt-1">
                      {prev.title}
                    </p>
                  </Link>
                )}
              </div>
              <div className="sm:text-right">
                {next && (
                  <Link href={`/journal/${next.slug}`} className="group block">
                    <span className="mono text-[10px] uppercase tracking-[0.18em] text-bark">
                      Next →
                    </span>
                    <p className="display text-xl text-walnut group-hover:text-terracotta mt-1">
                      {next.title}
                    </p>
                  </Link>
                )}
              </div>
            </nav>
          )}

          <div className="mt-16 rounded-[4px] border border-walnut/12 bg-cream p-8 sm:p-10">
            <p className="mono text-[10px] uppercase tracking-[0.22em] text-sage mb-2">
              Join the Grace Circle
            </p>
            <p className="text-bark mb-5">
              Receive new notes, sneak peeks, and launch updates from Pauline.
            </p>
            <GraceCircleForm source="journal" theme="light" />
          </div>
        </div>
      </div>
    </article>
  );
}
