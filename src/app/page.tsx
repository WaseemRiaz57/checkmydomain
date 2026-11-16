import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Steps from "@/components/Steps";
import Tools from "@/components/Tools";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import { homeFaqs } from "@/lib/home-faqs";
import { createPageMetadata, SITE_URL } from "@/lib/seo";

const title =
  "Web Design, Development & SEO for Local Businesses | CheckMyDomain";
const description =
  "CheckMyDomain is a web studio for local businesses: custom websites, local SEO and Google Business Profile setup, plus free business name and domain tools.";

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
        "CheckMyDomain is a web studio for local businesses. It designs and builds websites, sets up local SEO and Google Business Profiles, and runs free tools for naming a business and checking domain availability.",
      knowsAbout: [
        "Web design",
        "Web development",
        "Local SEO",
        "Google Business Profile",
        "E-commerce websites",
        "Branding and naming",
        "Website maintenance and hosting",
      ],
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
  mainEntity: homeFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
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
      <Services />
      <Steps />
      <Tools />
      <FAQ />
      <CTA />
    </>
  );
}
