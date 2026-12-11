"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createServerSupabase, createServiceSupabase } from "@/lib/supabase/server";
import { readingMinutes, slugify } from "@/lib/utils";
import { seedPosts } from "@/content/seed-posts";

async function requireAdmin() {
  const supabase = await createServerSupabase();
  if (!supabase) throw new Error("Supabase not configured");
  const {
    data: { user }
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data } = await supabase.from("admins").select("user_id").eq("user_id", user.id).maybeSingle();
  if (!data) redirect("/admin/login?error=unauthorized");
  return supabase;
}

export async function signOutAdmin() {
  const supabase = await createServerSupabase();
  if (supabase) await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function savePost(formData: FormData) {
  const supabase = await requireAdmin();

  const id = String(formData.get("id") || "");
  const title = String(formData.get("title") || "").trim();
  const rawSlug = String(formData.get("slug") || "").trim();
  const slug = slugify(rawSlug || title);
  const excerpt = String(formData.get("excerpt") || "").trim() || null;
  const content_html = String(formData.get("content_html") || "");
  const cover_url = String(formData.get("cover_url") || "").trim() || null;
  const tagsRaw = String(formData.get("tags") || "");
  const tags = tagsRaw
    .split(",")
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean);
  const status = String(formData.get("status") || "draft") === "published" ? "published" : "draft";
  const publishedAtRaw = String(formData.get("published_at") || "").trim();
  const published_at =
    status === "published"
      ? publishedAtRaw
        ? new Date(publishedAtRaw).toISOString()
        : new Date().toISOString()
      : publishedAtRaw
      ? new Date(publishedAtRaw).toISOString()
      : null;
  const og_title = String(formData.get("og_title") || "").trim() || null;
  const og_description = String(formData.get("og_description") || "").trim() || null;

  const payload = {
    title,
    slug,
    excerpt,
    content_html,
    cover_url,
    tags,
    status,
    published_at,
    reading_minutes: readingMinutes(content_html),
    og_title,
    og_description
  };

  if (id && id !== "new") {
    const { error } = await supabase.from("posts").update(payload).eq("id", id);
    if (error) throw new Error(error.message);
  } else {
    const { error } = await supabase.from("posts").insert(payload);
    if (error) throw new Error(error.message);
  }

  revalidatePath("/journal");
  revalidatePath(`/journal/${slug}`);
  revalidatePath("/admin/posts");
  redirect("/admin/posts");
}

export async function deletePost(id: string) {
  const supabase = await requireAdmin();
  await supabase.from("posts").delete().eq("id", id);
  revalidatePath("/journal");
  revalidatePath("/admin/posts");
}

export async function seedDraftPosts() {
  const supabase = await requireAdmin();
  const service = createServiceSupabase() ?? supabase;
  for (const p of seedPosts) {
    await service.from("posts").upsert(
      {
        slug: p.slug,
        title: p.title,
        excerpt: p.excerpt,
        content_html: p.content_html,
        tags: p.tags,
        status: "draft",
        reading_minutes: readingMinutes(p.content_html)
      },
      { onConflict: "slug", ignoreDuplicates: true }
    );
  }
  revalidatePath("/admin/posts");
}

export async function markMessageRead(id: string, isRead: boolean) {
  const supabase = await requireAdmin();
  await supabase.from("contact_messages").update({ is_read: isRead }).eq("id", id);
  revalidatePath("/admin/messages");
}

export async function updateApplicationStatus(id: string, status: "new" | "approved" | "declined") {
  const supabase = await requireAdmin();
  await supabase.from("launch_team_applications").update({ status }).eq("id", id);
  revalidatePath("/admin/launch-team");
}
