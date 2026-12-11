import type { Metadata } from "next";
import { copy } from "@/content/copy";
import SplitReveal from "@/components/fx/SplitReveal";
import { BotanicalCorner, BotanicalDivider } from "@/components/fx/BotanicalBg";
import LaunchTeamForm from "@/components/site/LaunchTeamForm";

export const metadata: Metadata = {
  title: "Launch Team",
  description:
    "Become a Grace Ambassador and help spread the message of healing and faith around the world."
};

export default function LaunchTeamPage() {
  return (
    <>
      <section className="sunlit-linen relative px-5 sm:px-8 pt-32 pb-16 overflow-hidden">
        <BotanicalCorner position="top-right" tone="earth" />
        <div className="relative mx-auto max-w-4xl">
          <p className="mono text-[10.5px] uppercase tracking-[0.24em] text-sage mb-5">
            {copy.launchTeam.eyebrow}
          </p>
          <SplitReveal
            as="h1"
            immediate
            className="display text-4xl sm:text-6xl text-walnut"
            stagger={0.04}
            accentWords={["Ambassador"]}
          >
            {copy.launchTeam.title}
          </SplitReveal>
          <p className="mt-6 text-lg text-bark max-w-2xl">
            {copy.launchTeam.intro}
          </p>

          <ul className="mt-10 grid sm:grid-cols-2 gap-4">
            {copy.launchTeam.benefits.map((b, i) => (
              <li
                key={i}
                className="flex items-start gap-3.5 rounded-[4px] border border-walnut/12 bg-cream p-5"
              >
                <span className="mono text-[11px] text-terracotta font-medium mt-0.5">
                  0{i + 1}
                </span>
                <span className="text-walnut/90">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <BotanicalDivider className="bg-linen" />

      <section className="warm-sand px-5 sm:px-8 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <p className="mono text-[10.5px] uppercase tracking-[0.24em] text-terracotta mb-6">
            {copy.launchTeam.applyCta}
          </p>
          <LaunchTeamForm />
        </div>
      </section>
    </>
  );
}
