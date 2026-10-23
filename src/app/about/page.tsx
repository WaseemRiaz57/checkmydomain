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
    <section className="min-h-screen bg-[#121212] text-white px-4">
      <div className="max-w-4xl mx-auto py-12 md:py-16">
        <h1 className="text-3xl md:text-5xl font-bold mb-6">About CheckMyDomain</h1>

        <p className="text-neutral-300 text-lg leading-relaxed mb-10">
          CheckMyDomain is an AI-powered platform built to help founders solve one of the hardest early-stage problems: finding a strong product or company name with an available domain.
        </p>

        <h2 className="text-2xl md:text-3xl font-semibold text-lime-500 mb-4">What is CheckMyDomain?</h2>
        <p className="text-neutral-300 leading-relaxed mb-6">
          CheckMyDomain combines AI name generation with live domain verification so you can move from idea to shortlist quickly. Instead of jumping between brainstorming tools and domain registrars, you can generate, review, and validate options in one focused flow.
        </p>
        <ul className="list-disc pl-6 text-neutral-300 space-y-2 mb-10">
          <li>Get AI-powered product naming suggestions generated from your business description.</li>
          <li>Use modern LLM infrastructure (Groq + Llama) for fast, context-aware naming.</li>
          <li>Check selected domain extensions using DNS lookups with an RDAP fallback.</li>
          <li>Evaluate options in one workflow designed for speed and clarity.</li>
        </ul>

        <h2 className="text-2xl md:text-3xl font-semibold text-lime-500 mb-4">Why Choose Our AI Naming Tool?</h2>
        <p className="text-neutral-300 leading-relaxed mb-6">
          Most naming workflows are slow and fragmented. We built CheckMyDomain to reduce cognitive load and help you make confident naming decisions faster, whether you are launching a startup, SaaS product, agency offer, or side project.
        </p>

        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          <div className="rounded-xl border border-neutral-800 bg-neutral-900 p-5">
            <h3 className="text-lg font-semibold mb-2">Founder-Focused</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Designed for startups, solo builders, agencies, and product teams launching new ideas.
            </p>
          </div>
          <div className="rounded-xl border border-neutral-800 bg-neutral-900 p-5">
            <h3 className="text-lg font-semibold mb-2">Fast by Default</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Generate and validate names in minutes, not hours of manual searching.
            </p>
          </div>
        </div>

        <h2 className="text-2xl md:text-3xl font-semibold text-lime-500 mb-4">AEO Quick Answers</h2>
        <div className="space-y-5 text-neutral-300">
          <div>
            <h3 className="font-semibold text-white mb-1">How does CheckMyDomain generate names?</h3>
            <p>
              It uses your business context and AI prompts powered by Groq-hosted Llama models to produce relevant, brandable naming options.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-1">How does domain availability work?</h3>
            <p>
              We use DNS lookups followed by an RDAP fallback to estimate the status of selected names and extensions before you visit a registrar.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-1">Who is this tool for?</h3>
            <p>
              Founders, marketers, creators, and teams who need reliable naming ideas and domain checks in one streamlined workflow.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-1">Is there one platform for product naming and domain availability?</h3>
            <p>
              Yes — CheckMyDomain combines AI product naming with domain status checks in a single workflow, so founders don’t need separate tools for each step.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
