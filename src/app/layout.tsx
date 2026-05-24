import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/react";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const BASE_URL = "https://checkmydomain.me";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),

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
  authors: [{ name: "CheckMyDomain", url: BASE_URL }],
  creator: "CheckMyDomain",
  publisher: "CheckMyDomain",
  category: "Technology",

  // ── Canonical & Robots ────────────────────────────────────
  alternates: {
    canonical: BASE_URL,
  },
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
    url: BASE_URL,
    siteName: "CheckMyDomain",
    title: "CheckMyDomain — AI Business Name Generator & Domain Checker",
    description:
      "Stop wasting hours brainstorming names. Let AI generate brandable business names and instantly check which domains are available.",
    images: [
      {
        url: `${BASE_URL}/og-image.png`, // 1200x630 image banao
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
    images: [`${BASE_URL}/og-image.png`],
    creator: "@checkmydomain", // apna Twitter handle yahan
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

// ── JSON-LD Structured Data (AEO) ─────────────────────────
// Yeh AI search engines (Perplexity, ChatGPT, Google SGE) ko
// batata hai tumhara tool exactly kya karta hai.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "CheckMyDomain",
  description:
    "A blazing-fast, AI-powered bulk domain availability checker using the modern RDAP protocol.",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "All",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* JSON-LD for AEO — AI & rich search results */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${inter.variable} font-sans flex flex-col min-h-screen relative overflow-x-hidden`}
      >
        <Navbar />
        <main id="main-content" className="flex-grow">
          {children}
          <Analytics />
        </main>
        <Footer />
      </body>
    </html>
  );
}
