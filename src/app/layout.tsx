import type { Metadata } from "next";
import { Newsreader, IBM_Plex_Mono, Homemade_Apple } from "next/font/google";
import "./globals.css";
import Nav from "@/components/site/Nav";
import Footer from "@/components/site/Footer";
import WhatsAppFab from "@/components/site/WhatsAppFab";
import { site } from "@/content/site";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap"
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-mono",
  display: "swap"
});

const homemadeApple = Homemade_Apple({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-homemade-apple",
  display: "swap"
});

export const metadata: Metadata = {
  title: {
    default: `${site.title} · ${site.subtitle}`,
    template: `%s · ${site.title}`
  },
  description:
    "A memoir of survival, faith, and the power of unconditional love by Varaidzo Pauline Chigumbu. Launching 27 October 2027.",
  metadataBase: new URL(site.url),
  openGraph: {
    title: `${site.title} · ${site.subtitle}`,
    description:
      "A memoir of survival, faith, and the power of unconditional love by Varaidzo Pauline Chigumbu.",
    type: "website",
    url: site.url
  },
  twitter: { card: "summary_large_image" }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${ibmPlexMono.variable} ${homemadeApple.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=zodiak@300,400,500,700,400i,500i&display=swap"
        />
      </head>
      <body className="bg-linen text-walnut antialiased">
        <div className="grain-overlay" aria-hidden="true" />
        <div className="clay-dust" aria-hidden="true" />
        <Nav />
        <main className="relative z-10 min-h-screen">{children}</main>
        <Footer />
        <WhatsAppFab />
      </body>
    </html>
  );
}
