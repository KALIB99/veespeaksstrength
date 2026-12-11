"use client";

import { useActionState } from "react";
import { subscribe } from "@/lib/actions/forms";

const initialState = { ok: false, error: "" };

export default function GraceCircleForm({
  source = "home",
  theme = "light"
}: {
  source?: string;
  theme?: "light" | "dark";
}) {
  const [state, formAction, pending] = useActionState(subscribe, initialState);
  const isDark = theme === "dark";

  return (
    <div className="@container w-full">
      <form
        action={formAction}
        className="flex flex-col gap-2.5 @min-[25rem]:flex-row"
      >
        <input type="hidden" name="source" value={source} />
        <input
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />
        <input
          type="email"
          name="email"
          autoComplete="email"
          required
          aria-label="Email address"
          placeholder="Your email address"
          className={`min-w-0 w-full rounded-full border pl-5 py-3.5 pr-12 text-base @min-[25rem]:flex-1 ${
            isDark
              ? "border-linen/40 bg-walnut/40 text-cream placeholder:text-linen/80 focus:border-petal"
              : "border-walnut/30 bg-cream text-walnut placeholder:text-bark focus:border-terracotta"
          }`}
        />
        <button type="submit" disabled={pending} className="btn btn-pill btn-terracotta shrink-0 disabled:opacity-70">
          {pending ? "Signing up…" : source === "book" ? "Join the waitlist" : "Notify me at launch"}
        </button>
      </form>

      {state?.ok && (
        <p role="status" className={`mt-3 text-base ${isDark ? "text-petal" : "text-sage"}`}>
          {source === "book" ? "You’re on the book waitlist." : "You’re on the launch list. Thank you for joining me."}
        </p>
      )}
      {state?.error && (
        <p role="alert" className={`mt-3 text-base ${isDark ? "text-petal" : "text-rosewood"}`}>
          {state.error}
        </p>
      )}
    </div>
  );
}
