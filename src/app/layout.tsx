import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Caveat, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import type { ReactNode } from "react";
import MotionProvider from "@/components/providers/MotionProvider";
import SiteHeader from "@/components/layout/SiteHeader";
import ScrollGuide from "@/components/mascot/ScrollGuide";
import { profile } from "@/content/profile";
import "./globals.css";

// Fonts are downloaded at build time and served from this site (no request to Google from the browser)
// Bricolage Grotesque: chunky, friendly display + body (variable weight and optical size)
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });
// Caveat: handwritten captions on the reel polaroids
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat", display: "swap" });
// Instrument Serif italic: editorial accent words in headings
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});
const jetBrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono", display: "swap" });

const title = `${profile.name} — ${profile.roles[0]} & ${profile.roles[2]}`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: title, template: `%s — ${profile.name}` },
  description: profile.tagline,
  authors: [{ name: profile.name }],
  openGraph: {
    type: "website",
    title,
    description: profile.tagline,
    siteName: profile.name,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title, description: profile.tagline },
};

export const viewport: Viewport = {
  themeColor: "#f3f1ec",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${instrumentSerif.variable} ${caveat.variable} ${jetBrainsMono.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <MotionProvider>
          <SiteHeader />
          {children}
          <ScrollGuide />
        </MotionProvider>
        {/* Vercel Web Analytics: anonymous visitor counts, no cookies */}
        <Analytics />
      </body>
    </html>
  );
}
