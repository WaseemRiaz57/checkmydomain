import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Steps from "@/components/Steps";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import { createPageMetadata, SITE_URL } from "@/lib/seo";

const title =
  "Free AI Business Name Generator with Domain Check | CheckMyDomain";
const description =
  "Generate brandable business names with AI and instantly check matching domain availability across popular extensions. Free to use with no signup required.";

export const metadata = createPageMetadata({
  title,
  description,
  path: new URL(`${SITE_URL}/`),
});

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  url: `${SITE_URL}/`,
  name: "CheckMyDomain",
  description,
};

export const dynamic = "force-static";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <Features />
      <Steps />
      <FAQ />
      <CTA />
    </>
  );
}
