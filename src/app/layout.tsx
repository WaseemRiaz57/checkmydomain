import type { Metadata } from "next";
import { Archivo, Azeret_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/react";
import { SITE_URL, SOCIAL_IMAGE } from "@/lib/seo";

// One variable family for everything. The width axis does the work:
// headings run condensed like shopfront lettering, body runs at normal width.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

// Domain names are the product's material, so they get their own face.
const azeret = Azeret_Mono({
  subsets: ["latin"],
  variable: "--font-azeret",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  // ── Core SEO ──────────────────────────────────────────────
  title: {
    default: "CheckMyDomain — AI Business Name Generator & Domain Checker",
    template: "%s | CheckMyDomain",
  },
  description:
    "Generate unique, brandable business names with AI and instantly check domain availability — all in one place. Free to use. Perfect for founders and startups.",
  keywords: [
    "business name generator",
    "AI business name generator",
    "domain availability checker",
    "domain name checker",
    "startup name generator",
    "brand name generator",
    "free domain checker",
    "AI naming tool",
    "check domain availability",
    "business name ideas",
  ],
  authors: [{ name: "CheckMyDomain", url: SITE_URL }],
  creator: "CheckMyDomain",
  publisher: "CheckMyDomain",
  category: "Technology",

  // Canonicals and social URLs are route-specific.
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // ── Open Graph (Facebook, LinkedIn) ───────────────────────
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "CheckMyDomain",
    title: "CheckMyDomain — AI Business Name Generator & Domain Checker",
    description:
      "Stop wasting hours brainstorming names. Let AI generate brandable business names and instantly check which domains are available.",
    images: [
      {
        url: SOCIAL_IMAGE,
        width: 1200,
        height: 630,
        alt: "CheckMyDomain — AI Business Name Generator & Domain Checker",
      },
    ],
  },

  // ── Twitter / X Card ──────────────────────────────────────
  twitter: {
    card: "summary_large_image",
    title: "CheckMyDomain — AI Business Name Generator & Domain Checker",
    description:
      "Generate unique business names with AI + instantly check domain availability. Free tool for founders and startups.",
    images: [SOCIAL_IMAGE],
  },

  // ── App / PWA hints ───────────────────────────────────────
  applicationName: "CheckMyDomain",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${archivo.variable} ${azeret.variable} scroll-smooth`}>
      <body
        className="font-sans flex flex-col min-h-dvh relative"
      >
        <Navbar />
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <main id="main-content" className="flex-grow">
          {children}
          <Analytics />
        </main>
        <Footer />
      </body>
    </html>
  );
}
