import sanitizeHtml from "sanitize-html";
import { createServerSupabase } from "@/lib/supabase/server";
import { seedPosts } from "@/content/seed-posts";
import { readingMinutes } from "@/lib/utils";

export type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  content_html: string;
  cover_url: string | null;
  tags: string[];
  status: "draft" | "published";
  published_at: string | null;
  reading_minutes: number;
  og_title: string | null;
  og_description: string | null;
  created_at: string;
  updated_at: string;
};

export function cleanPostHtml(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: [
      "h2", "h3", "h4", "p", "br", "strong", "em", "u", "s",
      "blockquote", "ul", "ol", "li", "a", "img", "hr", "figure", "figcaption"
    ],
    allowedAttributes: {
      a: ["href", "target", "rel"],
      img: ["src", "alt", "title", "width", "height"]
    },
    allowedSchemes: ["http", "https", "mailto"]
  });
}

function fallbackPosts(): Post[] {
  const now = new Date().toISOString();
  return seedPosts.map((p, idx) => ({
    id: `seed-${idx + 1}`,
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    content_html: p.content_html,
    cover_url: null,
    tags: p.tags,
    status: "published",
    published_at: now,
    reading_minutes: readingMinutes(p.content_html),
    og_title: p.title,
    og_description: p.excerpt,
    created_at: now,
    updated_at: now
  }));
}

export async function getPublishedPosts(tag?: string): Promise<Post[]> {
  const supabase = await createServerSupabase();
  if (!supabase) {
    const all = fallbackPosts();
    return tag ? all.filter((p) => p.tags.includes(tag)) : all;
  }

  let query = supabase
    .from("posts")
    .select("*")
    .eq("status", "published")
    .lte("published_at", new Date().toISOString())
    .order("published_at", { ascending: false });

  if (tag) {
    query = query.contains("tags", [tag]);
  }

  const { data, error } = await query;
  if (error || !data) return [];
  return data as Post[];
}

export async function getPublishedPostBySlug(slug: string): Promise<Post | null> {
  const supabase = await createServerSupabase();
  if (!supabase) {
    return fallbackPosts().find((p) => p.slug === slug) ?? null;
  }

  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .lte("published_at", new Date().toISOString())
    .maybeSingle();

  if (error || !data) return null;
  return data as Post;
}

export async function getAdjacentPosts(
  publishedAt: string | null
): Promise<{ prev: Pick<Post, "slug" | "title"> | null; next: Pick<Post, "slug" | "title"> | null }> {
  if (!publishedAt) return { prev: null, next: null };
  const supabase = await createServerSupabase();
  if (!supabase) return { prev: null, next: null };

  const now = new Date().toISOString();
  const [prevRes, nextRes] = await Promise.all([
    supabase
      .from("posts")
      .select("slug, title")
      .eq("status", "published")
      .lte("published_at", now)
      .lt("published_at", publishedAt)
      .order("published_at", { ascending: false })
      .limit(1)
      .maybeSingle(),
    supabase
      .from("posts")
      .select("slug, title")
      .eq("status", "published")
      .lte("published_at", now)
      .gt("published_at", publishedAt)
      .order("published_at", { ascending: true })
      .limit(1)
      .maybeSingle()
  ]);

  return {
    prev: (prevRes.data as Pick<Post, "slug" | "title"> | null) ?? null,
    next: (nextRes.data as Pick<Post, "slug" | "title"> | null) ?? null
  };
}
