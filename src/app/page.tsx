import Hero from "@/components/Hero";
import TldStrip from "@/components/TldStrip";
import Features from "@/components/Features";
import Steps from "@/components/Steps";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import { createPageMetadata, SITE_URL } from "@/lib/seo";

const title =
  "Free AI Business Name Generator with Domain Check | CheckMyDomain";
const description =
  "Generate brandable business names with AI and check domain availability instantly across .com, .ai, .io and more. Free to use, no signup. Try CheckMyDomain.";

export const metadata = createPageMetadata({
  title,
  description,
  path: new URL(`${SITE_URL}/`),
});

const siteGraphJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": "https://www.checkmydomain.me/#app",
      name: "CheckMyDomain",
      url: "https://www.checkmydomain.me/",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description:
        "Free AI business name generator with built-in domain availability checking across .com, .ai, .io, .co and custom extensions, using RDAP. No signup required.",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      featureList: [
        "AI brandable business name generation",
        "Domain availability checking via RDAP",
        "Multiple extension selection including custom extensions",
        "Bulk domain availability checker",
        "No signup required",
      ],
      creator: { "@id": "https://www.checkmydomain.me/#org" },
    },
    {
      "@type": "Organization",
      "@id": "https://www.checkmydomain.me/#org",
      name: "CheckMyDomain",
      url: "https://www.checkmydomain.me/",
      description:
        "CheckMyDomain is a free AI tool that generates brandable business names and checks domain availability in one flow.",
      founder: {
        "@type": "Person",
        name: "Waseem Riaz",
        jobTitle: "Software Engineer",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://www.checkmydomain.me/#site",
      name: "CheckMyDomain",
      url: "https://www.checkmydomain.me/",
    },
  ],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Can CheckMyDomain generate business names and check domains?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Describe your business in the AI name generator, choose the ideas you like, and check matching domains across your selected extensions, such as .com, .ai and .io, in the same flow.",
      },
    },
    {
      "@type": "Question",
      name: "Do I need an account to use the tools?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. You can generate business names and run domain checks without signing up.",
      },
    },
    {
      "@type": "Question",
      name: "Should I confirm an available domain before registering it?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Domain status can change, so confirm availability, registration price and renewal terms with a registrar before purchase.",
      },
    },
  ],
};

export const dynamic = "force-static";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(siteGraphJsonLd).replace(/</g, "\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\u003c"),
        }}
      />
      <Hero />
      <TldStrip />
      <Features />
      <Steps />
      <FAQ />
      <CTA />
    </>
  );
}
