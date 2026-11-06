import Link from "next/link";
import PageShell from "@/components/PageShell";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "About CheckMyDomain | AI Naming & Domain Discovery",
  description:
    "About CheckMyDomain, the free AI tool that helps founders generate brandable business names and check domain availability in one flow, with no signup.",
  path: "/about",
});

export const dynamic = "force-static";

export default function AboutPage() {
  return (
    <PageShell
      title="About CheckMyDomain"
      intro="CheckMyDomain is an AI-powered platform built to help founders solve one of the hardest early-stage challenges: finding a strong business name and a matching available domain quickly."
    >
      <h2>What is CheckMyDomain?</h2>
      <p>
        CheckMyDomain combines <Link href="/tool">AI name generation</Link> with{" "}
        <Link href="/domain-checker">live domain verification</Link> so you can move from idea to launch without switching between multiple tools.
      </p>
      <ul>
        <li>Get AI-powered product naming suggestions generated from your business description.</li>
        <li>Use modern LLM infrastructure (Groq + Llama) for fast, context-aware naming.</li>
        <li>Check selected domain extensions using DNS lookups with an RDAP fallback.</li>
        <li>Evaluate options in one workflow designed for speed and clarity.</li>
      </ul>
      <h2>Why Choose Our AI Naming Tool?</h2>
      <p>
        Most naming workflows are slow and fragmented. We built CheckMyDomain to reduce cognitive load and help teams make naming decisions with confidence.
      </p>
      <h3>Founder-Focused</h3>
      <p>Designed for startups, solo builders, agencies, and product teams launching new ideas.</p>
      <h3>Fast by Default</h3>
      <p>Generate and validate names in minutes, not hours of manual searching.</p>
      <h2>AEO Quick Answers</h2>
      <h3>How does CheckMyDomain generate names?</h3>
      <p>
        It uses your business context and AI prompts powered by Groq-hosted Llama models to produce relevant, brandable naming options.
      </p>
      <h3>How does domain availability work?</h3>
      <p>
        We use DNS lookups followed by an RDAP fallback to estimate the status of selected names and extensions. Final availability should be confirmed with a registrar.
      </p>
      <h3>Who is this tool for?</h3>
      <p>
        Founders, marketers, creators, and teams who need reliable naming ideas and domain checks in one flow.
      </p>
      <h3>Is there one platform for product naming and domain availability checks?</h3>
      <p>
        Yes — CheckMyDomain combines AI product naming with domain status checks in a single workflow, so founders don&apos;t need separate tools.
      </p>
    </PageShell>
  );
}
