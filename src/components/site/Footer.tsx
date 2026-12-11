import Link from "next/link";
import { copy } from "@/content/copy";
import { site, whatsappLink } from "@/content/site";
import { BotanicalCorner, FooterTear, RimFlower } from "@/components/fx/BotanicalBg";

export default function Footer() {
  return (
    <footer className="relative z-10 warm-earth-band">
      <FooterTear />
      <BotanicalCorner position="bottom-right" tone="light" className="opacity-[0.09]" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 pt-16 pb-12 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <RimFlower className="-rotate-12" />
            <p className="display text-2xl text-cream">God&apos;s <em>Grace</em></p>
          </div>
          <p className="mt-4 text-base italic text-linen/75 max-w-sm leading-relaxed">
            &ldquo;{copy.about.pullQuote}&rdquo;
          </p>
          <p className="mono text-[10px] uppercase tracking-[0.22em] text-petal mt-5">
            {site.launchLabel}
          </p>
        </div>

        <div className="md:col-span-3">
          <p className="mono text-[10px] uppercase tracking-[0.22em] text-linen/50 mb-4">
            Explore
          </p>
          <nav className="flex flex-col gap-2.5">
            {copy.nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="mono text-[11px] uppercase tracking-[0.15em] text-linen/80 hover:text-petal transition-colors"
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="md:col-span-4">
          <p className="mono text-[10px] uppercase tracking-[0.22em] text-linen/50 mb-4">
            Connect with Pauline
          </p>
          <div className="flex flex-col gap-2.5">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mono text-[11px] uppercase tracking-[0.15em] text-petal hover:text-cream transition-colors"
            >
              WhatsApp Direct →
            </a>
            <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="mono text-[11px] uppercase tracking-[0.15em] text-linen/80 hover:text-petal transition-colors">
              Instagram
            </a>
            <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className="mono text-[11px] uppercase tracking-[0.15em] text-linen/80 hover:text-petal transition-colors">
              Facebook
            </a>
            <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" className="mono text-[11px] uppercase tracking-[0.15em] text-linen/80 hover:text-petal transition-colors">
              LinkedIn
            </a>
            <a href={`mailto:${site.social.email}`} className="mono text-[11px] uppercase tracking-[0.15em] text-linen/80 hover:text-petal transition-colors">
              {site.social.email}
            </a>
          </div>
        </div>
      </div>

      <div className="relative border-t border-linen/12">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="mono text-[10px] uppercase tracking-[0.16em] text-linen/55">
            © {new Date().getFullYear()} {site.author}. {copy.footer.rights}
          </p>
          <Link
            href="/journal/rss.xml"
            className="mono text-[10px] uppercase tracking-[0.16em] text-linen/50 hover:text-petal"
          >
            RSS Feed
          </Link>
        </div>
      </div>
    </footer>
  );
}
