import Link from "next/link";
import { createServerSupabase } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const supabase = await createServerSupabase();
  let counts = { posts: 0, subscribers: 0, applications: 0, unreadMessages: 0 };

  if (supabase) {
    const [p, s, a, m] = await Promise.all([
      supabase.from("posts").select("id", { count: "exact", head: true }),
      supabase.from("subscribers").select("id", { count: "exact", head: true }),
      supabase.from("launch_team_applications").select("id", { count: "exact", head: true }),
      supabase.from("contact_messages").select("id", { count: "exact", head: true }).eq("is_read", false)
    ]);
    counts = {
      posts: p.count ?? 0,
      subscribers: s.count ?? 0,
      applications: a.count ?? 0,
      unreadMessages: m.count ?? 0
    };
  }

  const cards = [
    { label: "Journal Posts", value: counts.posts, href: "/admin/posts" },
    { label: "Grace Circle", value: counts.subscribers, href: "/admin/subscribers" },
    { label: "Launch Team", value: counts.applications, href: "/admin/launch-team" },
    { label: "Unread Messages", value: counts.unreadMessages, href: "/admin/messages" }
  ];

  return (
    <div>
      <h1 className="display text-4xl text-parchment mb-8">Dashboard</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map((c) => (
          <Link
            key={c.label}
            href={c.href}
            className="border border-parchment/15 bg-ink-soft p-6 hover:border-ochre transition-colors"
          >
            <p className="mono text-[10px] uppercase tracking-[0.22em] text-parchment/60">{c.label}</p>
            <p className="display text-5xl text-ochre mt-3">{c.value}</p>
          </Link>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/admin/posts/new" className="btn btn-gold">New Journal Post</Link>
        <Link href="/journal" className="btn btn-ghost">View Public Journal</Link>
      </div>
    </div>
  );
}
