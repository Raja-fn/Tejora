import type { Metadata, Viewport } from "next";
import { Caveat, Instrument_Serif, Inter_Tight, Unbounded } from "next/font/google";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Cursor } from "@/components/layout/Cursor";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/content";
import { colors } from "@/lib/tokens";
import "./globals.css";

const display = localFont({
  src: "../fonts/ClashDisplay-Variable.woff2",
  weight: "200 700",
  variable: "--font-display",
  display: "swap",
});

// Only downloaded if Clash Display fails to load.
const displayFallback = Unbounded({
  subsets: ["latin"],
  variable: "--font-display-fallback",
  display: "swap",
  preload: false,
});

const body = Inter_Tight({ subsets: ["latin"], variable: "--font-body", display: "swap" });

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-serif",
  display: "swap",
  preload: false,
});

const hand = Caveat({ subsets: ["latin"], weight: "500", variable: "--font-hand", display: "swap", preload: false });

const title = `${site.brand.name} | Media, marketing and tech studio`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: site.brand.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: site.brand.name,
    title,
    description: site.brand.description,
  },
  twitter: { card: "summary_large_image", title, description: site.brand.description },
};

export const viewport: Viewport = { themeColor: colors.ink, colorScheme: "dark" };

export default function RootLayout({ children }: { children: ReactNode }) {
  const fonts = [display, displayFallback, body, serif, hand].map((font) => font.variable).join(" ");
  return (
    <html lang="en-IN" className={fonts}>
      <head>
        {/* Scroll reveals start hidden, so show everything when JavaScript is off. */}
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
      </head>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
        <Cursor />
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
