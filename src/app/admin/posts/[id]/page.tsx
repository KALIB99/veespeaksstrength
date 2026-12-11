import Link from "next/link";
import { createServerSupabase } from "@/lib/supabase/server";
import { savePost } from "@/lib/actions/admin";
import TiptapEditor from "@/components/admin/TiptapEditor";
import type { Post } from "@/lib/posts";

export const dynamic = "force-dynamic";

const inputCls =
  "w-full bg-transparent border-b border-parchment/30 focus:border-ochre px-1 py-2 text-parchment placeholder:text-parchment/40 outline-none";

export default async function AdminPostEditorPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let post: Post | null = null;

  if (id !== "new") {
    const supabase = await createServerSupabase();
    if (supabase) {
      const { data } = await supabase.from("posts").select("*").eq("id", id).maybeSingle();
      post = (data as Post | null) ?? null;
    }
  }

  const publishedLocal = post?.published_at
    ? new Date(post.published_at).toISOString().slice(0, 16)
    : "";

  return (
    <div>
      <Link href="/admin/posts" className="mono text-[10px] uppercase tracking-[0.22em] text-ochre/80">
        ← All Posts
      </Link>
      <h1 className="display text-4xl text-parchment mt-3 mb-8">
        {post ? "Edit Post" : "New Post"}
      </h1>

      <form action={savePost} className="grid gap-6 max-w-4xl">
        <input type="hidden" name="id" value={post?.id ?? "new"} />

        <div className="grid sm:grid-cols-2 gap-6">
          <label className="flex flex-col gap-1.5">
            <span className="mono text-[10px] uppercase tracking-[0.2em] text-parchment/60">Title *</span>
            <input name="title" required defaultValue={post?.title ?? ""} className={inputCls} />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="mono text-[10px] uppercase tracking-[0.2em] text-parchment/60">Slug (auto if blank)</span>
            <input name="slug" defaultValue={post?.slug ?? ""} className={inputCls} />
          </label>
        </div>

        <label className="flex flex-col gap-1.5">
          <span className="mono text-[10px] uppercase tracking-[0.2em] text-parchment/60">Excerpt</span>
          <textarea name="excerpt" rows={2} defaultValue={post?.excerpt ?? ""} className={inputCls} />
        </label>

        <div className="grid sm:grid-cols-3 gap-6">
          <label className="flex flex-col gap-1.5">
            <span className="mono text-[10px] uppercase tracking-[0.2em] text-parchment/60">Status</span>
            <select
              name="status"
              defaultValue={post?.status ?? "draft"}
              className="bg-ink-soft border border-parchment/25 px-3 py-2 text-parchment"
            >
              <option value="draft">Draft</option>
              <option value="published">Published / Scheduled</option>
            </select>
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="mono text-[10px] uppercase tracking-[0.2em] text-parchment/60">Publish / Schedule At</span>
            <input
              type="datetime-local"
              name="published_at"
              defaultValue={publishedLocal}
              className="bg-ink-soft border border-parchment/25 px-3 py-2 text-parchment"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="mono text-[10px] uppercase tracking-[0.2em] text-parchment/60">Tags (comma-separated)</span>
            <input name="tags" defaultValue={post?.tags?.join(", ") ?? ""} className={inputCls} placeholder="faith, healing" />
          </label>
        </div>

        <label className="flex flex-col gap-1.5">
          <span className="mono text-[10px] uppercase tracking-[0.2em] text-parchment/60">Cover Image URL</span>
          <input name="cover_url" defaultValue={post?.cover_url ?? ""} className={inputCls} placeholder="https://…" />
        </label>

        <div>
          <span className="mono text-[10px] uppercase tracking-[0.2em] text-parchment/60 block mb-2">Content</span>
          <TiptapEditor name="content_html" initialHtml={post?.content_html ?? ""} />
        </div>

        <div className="grid sm:grid-cols-2 gap-6 border-t border-parchment/15 pt-6">
          <label className="flex flex-col gap-1.5">
            <span className="mono text-[10px] uppercase tracking-[0.2em] text-parchment/60">SEO / OG Title</span>
            <input name="og_title" defaultValue={post?.og_title ?? ""} className={inputCls} />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="mono text-[10px] uppercase tracking-[0.2em] text-parchment/60">SEO / OG Description</span>
            <input name="og_description" defaultValue={post?.og_description ?? ""} className={inputCls} />
          </label>
        </div>

        <div className="flex gap-3 pt-2">
          <button type="submit" className="btn btn-gold">Save Post</button>
          <Link href="/admin/posts" className="btn btn-ghost">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
