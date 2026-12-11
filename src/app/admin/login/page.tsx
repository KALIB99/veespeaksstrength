"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const supabase = createClient();
    if (!supabase) {
      setError("Supabase environment variables are not configured.");
      return;
    }
    setLoading(true);
    const { error: authErr } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (authErr) {
      setError(authErr.message);
      return;
    }
    router.push("/admin");
    router.refresh();
  };

  return (
    <section className="px-5 sm:px-8 py-24 flex justify-center">
      <div className="w-full max-w-md border border-parchment/15 bg-ink-soft p-8">
        <p className="mono text-[10px] uppercase tracking-[0.24em] text-ochre mb-3">Admin</p>
        <h1 className="display text-3xl text-parchment mb-6">Sign in</h1>
        <form onSubmit={onSubmit} className="grid gap-5">
          <label className="flex flex-col gap-1.5">
            <span className="mono text-[10px] uppercase tracking-[0.2em] text-parchment/60">Email</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-transparent border-b border-parchment/30 focus:border-ochre py-2 text-parchment outline-none"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="mono text-[10px] uppercase tracking-[0.2em] text-parchment/60">Password</span>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-transparent border-b border-parchment/30 focus:border-ochre py-2 text-parchment outline-none"
            />
          </label>
          <button type="submit" disabled={loading} className="btn btn-gold justify-center mt-2">
            {loading ? "Signing in…" : "Sign in"}
          </button>
          {error && <p className="mono text-[11px] text-oxblood">{error}</p>}
        </form>
      </div>
    </section>
  );
}
