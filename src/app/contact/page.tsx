"use client";

import { useActionState } from "react";
import { sendMessage } from "@/lib/actions/forms";
import { copy } from "@/content/copy";
import { site, whatsappLink } from "@/content/site";
import { BotanicalCorner, BotanicalDivider } from "@/components/fx/BotanicalBg";

const initialState = { ok: false, error: "" };
const inputCls =
  "w-full bg-cream border border-walnut/20 focus:border-terracotta px-3.5 py-2.5 text-walnut placeholder:text-bark/55 outline-none rounded-[3px]";

export default function ContactClient() {
  const [state, formAction] = useActionState(sendMessage, initialState);

  return (
    <>
      <section className="sunlit-linen relative px-5 sm:px-8 pt-32 pb-14 overflow-hidden">
        <BotanicalCorner position="top-right" tone="sage" />
        <div className="relative mx-auto max-w-5xl">
          <p className="mono text-[10.5px] uppercase tracking-[0.24em] text-terracotta mb-5">
            {copy.contact.eyebrow}
          </p>
          <h1 className="display text-4xl sm:text-6xl text-walnut">
            {copy.contact.title}
          </h1>
          <p className="mt-5 text-lg text-bark max-w-xl">
            {copy.contact.intro}
          </p>
        </div>
      </section>

      <BotanicalDivider className="bg-linen" />

      <section className="bg-linen px-5 sm:px-8 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl grid md:grid-cols-12 gap-12">
          <form action={formAction} className="md:col-span-7 grid gap-5">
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
            </div>
            <label className="flex flex-col gap-1.5">
              <span className="mono text-[10px] uppercase tracking-[0.2em] text-bark">Subject</span>
              <input name="subject" className={inputCls} placeholder="What is this about?" />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="mono text-[10px] uppercase tracking-[0.2em] text-bark">Message *</span>
              <textarea name="message" required rows={5} className={inputCls} placeholder="Your message" />
            </label>
            <button type="submit" className="btn btn-terracotta justify-self-start mt-2">
              Send Message
            </button>
            {state?.ok && (
              <p className="mono text-[11px] uppercase tracking-[0.16em] text-sage">
                Message sent. Pauline will be in touch.
              </p>
            )}
            {state?.error && (
              <p className="mono text-[11px] uppercase tracking-[0.16em] text-rosewood">
                {state.error}
              </p>
            )}
          </form>

          <aside className="md:col-span-5 space-y-6">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-[4px] border border-sage/35 bg-sage-tint/60 p-7 hover:border-sage transition-colors"
            >
              <p className="mono text-[10px] uppercase tracking-[0.2em] text-sage mb-2">
                {copy.contact.whatsappLabel}
              </p>
              <p className="display text-2xl text-walnut">Chat directly on WhatsApp →</p>
            </a>

            <div className="rounded-[4px] border border-walnut/12 bg-cream p-7">
              <p className="mono text-[10px] uppercase tracking-[0.2em] text-bark mb-4">
                Find Pauline Online
              </p>
              <div className="flex flex-col gap-3">
                <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="mono text-[11px] uppercase tracking-[0.16em] text-walnut hover:text-terracotta">Instagram →</a>
                <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className="mono text-[11px] uppercase tracking-[0.16em] text-walnut hover:text-terracotta">Facebook →</a>
                <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" className="mono text-[11px] uppercase tracking-[0.16em] text-walnut hover:text-terracotta">LinkedIn →</a>
                <a href={`mailto:${site.social.email}`} className="mono text-[11px] uppercase tracking-[0.16em] text-walnut hover:text-terracotta">{site.social.email}</a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
