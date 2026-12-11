import Link from "next/link";
import { createServerSupabase } from "@/lib/supabase/server";
import { deletePost, seedDraftPosts } from "@/lib/actions/admin";
import { formatDate } from "@/lib/utils";
import type { Post } from "@/lib/posts";

export const dynamic = "force-dynamic";

export default async function AdminPostsPage() {
  const supabase = await createServerSupabase();
  let posts: Post[] = [];
  if (supabase) {
    const { data } = await supabase
      .from("posts")
      .select("*")
      .order("updated_at", { ascending: false });
    posts = (data as Post[]) ?? [];
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <h1 className="display text-4xl text-parchment">Journal Posts</h1>
        <div className="flex flex-wrap gap-3">
          {posts.length === 0 && (
            <form action={seedDraftPosts}>
              <button type="submit" className="btn btn-ghost">Seed 4 Draft Posts</button>
            </form>
          )}
          <Link href="/admin/posts/new" className="btn btn-gold">New Post</Link>
        </div>
      </div>

      {posts.length === 0 ? (
        <p className="text-parchment/60 italic">No posts yet. Create one or seed the 4 starter drafts.</p>
      ) : (
        <div className="border border-parchment/15 divide-y divide-parchment/10">
          {posts.map((p) => {
            const isScheduled =
              p.status === "published" && p.published_at && new Date(p.published_at) > new Date();
            return (
              <div key={p.id} className="p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <Link href={`/admin/posts/${p.id}`} className="display text-2xl text-parchment hover:text-ochre">
                    {p.title}
                  </Link>
                  <div className="mono text-[10px] uppercase tracking-[0.2em] text-parchment/60 mt-1 flex flex-wrap gap-3">
                    <span className={p.status === "published" ? "text-ochre" : ""}>
                      {isScheduled ? "Scheduled" : p.status}
                    </span>
                    {p.published_at && <span>{formatDate(p.published_at)}</span>}
                    <span>/{p.slug}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Link href={`/admin/posts/${p.id}`} className="mono text-[10px] uppercase tracking-[0.2em] text-ochre">
                    Edit
                  </Link>
                  <form action={deletePost.bind(null, p.id)}>
                    <button type="submit" className="mono text-[10px] uppercase tracking-[0.2em] text-oxblood hover:text-parchment">
                      Delete
                    </button>
                  </form>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
