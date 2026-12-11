"use server";

import { z } from "zod";
import { createServiceSupabase } from "@/lib/supabase/server";

const RateMap = new Map<string, { count: number; reset: number }>();
const WINDOW_MS = 60_000;
const MAX_PER_IP = 5;

function rateLimit(ip: string) {
  const now = Date.now();
  const entry = RateMap.get(ip);
  if (!entry || entry.reset < now) {
    RateMap.set(ip, { count: 1, reset: now + WINDOW_MS });
    return true;
  }
  if (entry.count >= MAX_PER_IP) return false;
  entry.count += 1;
  return true;
}

// Lazy import headers inside the action (next/headers)
async function getIp(): Promise<string> {
  try {
    const { headers } = await import("next/headers");
    const h = await headers();
    return h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  } catch {
    return "unknown";
  }
}

const EmailSchema = z.object({
  email: z.string().email(),
  source: z.string().max(40).default("home"),
  company: z.string().max(0).optional() // honeypot
});

export type FormState = { ok: boolean; error: string };

export async function subscribe(_prev: FormState, formData: FormData): Promise<FormState> {
  const ip = await getIp();
  if (!rateLimit(ip)) return { ok: false, error: "Too many attempts. Try again shortly." };

  const parsed = EmailSchema.safeParse({
    email: formData.get("email"),
    source: formData.get("source"),
    company: formData.get("company")
  });
  if (!parsed.success) return { ok: false, error: "Please enter a valid email." };
  if (parsed.data.company) return { ok: true, error: "" }; // bot filled honeypot — silently succeed

  const supabase = createServiceSupabase();
  if (!supabase) {
    // Dev fallback when Supabase env not configured.
    console.log("[dev] subscribe", parsed.data.email, parsed.data.source);
    return { ok: true, error: "" };
  }

  const { error } = await supabase.from("subscribers").upsert(
    { email: parsed.data.email.toLowerCase(), source: parsed.data.source },
    { onConflict: "email", ignoreDuplicates: false }
  );
  if (error && error.code === "23505") return { ok: true, error: "" }; // already subscribed
  if (error) return { ok: false, error: "Something went wrong. Please try again." };

  return { ok: true, error: "" };
}

const LaunchSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email(),
  country: z.string().max(120).optional(),
  instagram: z.string().max(120).optional(),
  facebook: z.string().max(120).optional(),
  why_join: z.string().max(2000).optional(),
  how_help: z.string().max(2000).optional(),
  company: z.string().max(0).optional()
});

export async function applyLaunchTeam(_prev: FormState, formData: FormData): Promise<FormState> {
  const ip = await getIp();
  if (!rateLimit(ip)) return { ok: false, error: "Too many attempts. Try again shortly." };

  const parsed = LaunchSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { ok: false, error: "Please complete the required fields." };
  if (parsed.data.company) return { ok: true, error: "" };

  const supabase = createServiceSupabase();
  if (!supabase) {
    console.log("[dev] launch team application", parsed.data.email);
    return { ok: true, error: "" };
  }

  const { error } = await supabase.from("launch_team_applications").insert({
    name: parsed.data.name,
    email: parsed.data.email.toLowerCase(),
    country: parsed.data.country ?? null,
    instagram: parsed.data.instagram ?? null,
    facebook: parsed.data.facebook ?? null,
    why_join: parsed.data.why_join ?? null,
    how_help: parsed.data.how_help ?? null
  });
  if (error) return { ok: false, error: "Something went wrong. Please try again." };
  return { ok: true, error: "" };
}

const ContactSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email(),
  subject: z.string().max(200).optional(),
  message: z.string().min(5).max(5000),
  company: z.string().max(0).optional()
});

export async function sendMessage(_prev: FormState, formData: FormData): Promise<FormState> {
  const ip = await getIp();
  if (!rateLimit(ip)) return { ok: false, error: "Too many attempts. Try again shortly." };

  const parsed = ContactSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { ok: false, error: "Please complete the required fields." };
  if (parsed.data.company) return { ok: true, error: "" };

  const supabase = createServiceSupabase();
  if (!supabase) {
    console.log("[dev] contact message", parsed.data.email, parsed.data.message);
    return { ok: true, error: "" };
  }

  const { error } = await supabase.from("contact_messages").insert({
    name: parsed.data.name,
    email: parsed.data.email.toLowerCase(),
    subject: parsed.data.subject ?? null,
    message: parsed.data.message
  });
  if (error) return { ok: false, error: "Something went wrong. Please try again." };
  return { ok: true, error: "" };
}