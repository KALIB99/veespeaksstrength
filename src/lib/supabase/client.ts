import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anon) {
    // Return a no-op-ish client in dev when env not set, to avoid crashes.
    return null as unknown as ReturnType<typeof createBrowserClient>;
  }
  return createBrowserClient(url, anon);
}
