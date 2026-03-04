import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AuthProvider from "@/components/AuthProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollAnimationProvider from "@/components/ScrollAnimationProvider";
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
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": `${BASE_URL}/#webapp`,
      name: "CheckMyDomain",
      url: BASE_URL,
      description:
        "AI-powered business name generator that instantly checks domain availability for all generated names.",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      featureList: [
        "AI-generated business name suggestions",
        "Real-time domain availability checking",
        "Multiple domain extensions checked simultaneously",
        "Free to use with no sign-up required",
      ],
    },
    {
      "@type": "Organization",
      "@id": `${BASE_URL}/#organization`,
      name: "CheckMyDomain",
      url: BASE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${BASE_URL}/logo.png`,
      },
    },
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      url: BASE_URL,
      name: "CheckMyDomain",
      publisher: { "@id": `${BASE_URL}/#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${BASE_URL}/?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "How does CheckMyDomain work?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Enter your business idea or niche. Our AI generates a list of unique, brandable business name suggestions and instantly checks domain availability for all of them in real-time.",
          },
        },
        {
          "@type": "Question",
          name: "Is CheckMyDomain free to use?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, CheckMyDomain is completely free to use. No sign-up required.",
          },
        },
        {
          "@type": "Question",
          name: "Which domain extensions does CheckMyDomain check?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "CheckMyDomain checks popular domain extensions including .com, .net, .org, .io, and more for each generated business name.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        {/* JSON-LD for AEO — AI & rich search results */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans flex flex-col min-h-screen">
        <AuthProvider>
          <ScrollAnimationProvider>
            <Navbar />
            <main className="flex-grow">
              {children}
              <Analytics />
            </main>
            <Footer />
          </ScrollAnimationProvider>
        </AuthProvider>
      </body>
    </html>
  );
}