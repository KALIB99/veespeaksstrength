"use client";

import { useActionState } from "react";
import { applyLaunchTeam } from "@/lib/actions/forms";

const initialState = { ok: false, error: "" };

const inputCls =
  "w-full bg-cream border border-walnut/20 focus:border-terracotta px-3.5 py-2.5 text-walnut placeholder:text-bark/55 outline-none rounded-[3px]";

export default function LaunchTeamForm() {
  const [state, formAction] = useActionState(applyLaunchTeam, initialState);
  return (
    <form action={formAction} className="grid gap-5">
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="grid sm:grid-cols-2 gap-5">
        <label className="flex flex-col gap-1.5">
          <span className="mono text-[10px] uppercase tracking-[0.2em] text-bark">Name *</span>
          <input name="name" required className={inputCls} placeholder="Your name" />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="mono text-[10px] uppercase tracking-[0.2em] text-bark">Email *</span>
          <input type="email" name="email" required className={inputCls} placeholder="you@email.com" />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="mono text-[10px] uppercase tracking-[0.2em] text-bark">Country</span>
          <input name="country" className={inputCls} placeholder="Where you live" />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="mono text-[10px] uppercase tracking-[0.2em] text-bark">Instagram</span>
          <input name="instagram" className={inputCls} placeholder="@handle" />
        </label>
      </div>
      <label className="flex flex-col gap-1.5">
        <span className="mono text-[10px] uppercase tracking-[0.2em] text-bark">Why do you want to join?</span>
        <textarea name="why_join" rows={3} className={inputCls} placeholder="Tell us your why" />
      </label>
      <label className="flex flex-col gap-1.5">
        <span className="mono text-[10px] uppercase tracking-[0.2em] text-bark">How could you help spread the message?</span>
        <textarea name="how_help" rows={3} className={inputCls} placeholder="Your ideas, platforms, community" />
      </label>
      <button type="submit" className="btn btn-terracotta justify-self-start mt-2">
        Apply to Join the Launch Team
      </button>
      {state?.ok && (
        <p className="mono text-[11px] uppercase tracking-[0.16em] text-sage">
          Application received. Welcome to the Launch Team.
        </p>
      )}
      {state?.error && (
        <p className="mono text-[11px] uppercase tracking-[0.16em] text-rosewood">
          {state.error}
        </p>
      )}
    </form>
  );
}
