import Link from "next/link";
import DomainCheckerClient from "@/components/domain-checker/DomainCheckerClient";
import { createPageMetadata } from "@/lib/seo";

const title = "Free Bulk Domain Availability Checker | CheckMyDomain";
const description =
  "Check multiple domain names at once, free. Add your shortlist, pick extensions like .com, .ai and .io, and see every combination in one organized search.";

export const metadata = createPageMetadata({
  title,
  description,
  path: "/domain-checker",
});

export const dynamic = "force-static";

const extensions = [
  ".com",
  ".net",
  ".org",
  ".io",
  ".co",
  ".ai",
  ".biz",
  ".info",
  ".me",
  ".us",
  ".uk",
  ".de",
  ".fr",
  ".it",
  ".br",
  ".in",
  ".pk",
];

const faqs = [
  {
    question: "Can I check multiple domain names at once?",
    answer:
      "Yes. Add several names, choose one or more extensions, and the tool checks every name-and-extension combination in the same search.",
  },
  {
    question: "Can I check .com, .ai and .io domains together?",
    answer:
      "Yes. .com, .ai, and .io are built-in choices and can be selected together. You can combine them with other listed or custom extensions.",
  },
  {
    question: "How accurate are the domain availability results?",
    answer:
      "The checker uses DNS lookups followed by an RDAP request when DNS has no registration signal. Results are a useful screening step, but availability can change and should be confirmed with a registrar before purchase.",
  },
  {
    question: "How many domains can I check in one search?",
    answer:
      "The interface does not publish a fixed maximum. Each added name is checked against every selected extension, so a larger combination creates more requests and may take longer or return unknown results.",
  },
  {
    question: "What should I do after finding an available domain?",
    answer:
      "Confirm the current status and price with a registrar, review the name for trademark conflicts, and register it promptly if it still fits your brand and budget.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: {
      "@type": "Answer",
      text: answer,
    },
  })),
};

export default function DomainCheckerPage() {
  return (
    <>
      <DomainCheckerClient />

      <section
        className="border-t border-white/5 bg-[#0A0A0F] px-4 py-20 text-white sm:px-6"
        aria-labelledby="domain-checker-guide-heading"
      >
        <div className="mx-auto max-w-4xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#84CC16]">
            Domain checking guide
          </p>
          <h2
            id="domain-checker-guide-heading"
            className="mb-5 text-3xl font-bold tracking-tight sm:text-4xl"
          >
            Check domain name availability in bulk
          </h2>
          <div className="space-y-5 text-lg leading-8 text-slate-300">
            <p>
              Use this free bulk domain checker when you already have name
              ideas and need to compare availability quickly. It works well
              after generating a shortlist with the{" "}
              <Link href="/tool" className="font-semibold text-[#84CC16]">
                AI business name generator
              </Link>
              .
            </p>
            <p>
              Add each name separately, select one or more extensions, and run
              one combined search. Results are grouped by domain so you can
              review the available extensions for each idea without repeating
              the process.
            </p>
          </div>

          <div className="mt-14 grid gap-10 md:grid-cols-2">
            <div>
              <h3 className="mb-4 text-xl font-semibold">
                How bulk checking works
              </h3>
              <ol className="list-decimal space-y-2 pl-5 leading-7 text-slate-300 marker:font-semibold marker:text-[#84CC16]">
                <li>Enter a domain name or just the name idea.</li>
                <li>Add more names to build your comparison list.</li>
                <li>Select built-in extensions or add a custom extension.</li>
                <li>Run the search and review results grouped by name.</li>
                <li>Confirm your choice with a registrar before buying.</li>
              </ol>
            </div>
            <div>
              <h3 className="mb-4 text-xl font-semibold">
                Supported extensions
              </h3>
              <ul className="flex flex-wrap gap-2" aria-label="Supported domain extensions">
                {extensions.map((extension) => (
                  <li
                    key={extension}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-sm text-slate-200"
                  >
                    {extension}
                  </li>
                ))}
                <li className="rounded-full border border-[#84CC16]/30 bg-[#84CC16]/10 px-3 py-1.5 text-sm font-semibold text-[#84CC16]">
                  + custom
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-14 space-y-5 leading-8 text-slate-300">
            <h3 className="text-xl font-semibold text-white">
              How availability is checked
            </h3>
            <p>
              The checker first looks for a DNS registration signal. If DNS
              does not settle the result, it sends an RDAP request for another
              registration signal. A domain marked available should still be
              confirmed at a registrar because records and reservations can
              change.
            </p>
            <p>
              Need names first? Return to the{" "}
              <Link href="/tool" className="font-semibold text-[#84CC16]">
                business name generator
              </Link>{" "}
              to generate and review a fresh shortlist.
            </p>
          </div>

          <section className="mt-20" aria-labelledby="domain-checker-faq-heading">
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify(faqJsonLd).replace(/</g, "\u003c"),
              }}
            />
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#84CC16]">
              FAQ
            </p>
            <h2
              id="domain-checker-faq-heading"
              className="mb-8 text-3xl font-bold text-white"
            >
              Domain checker FAQs
            </h2>
            <div className="space-y-3">
              {faqs.map(({ question, answer }) => (
                <details
                  key={question}
                  className="group rounded-xl border border-white/10 bg-white/[0.02] open:border-[#84CC16]/30 open:bg-[#84CC16]/5"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-semibold text-white">
                    <span>{question}</span>
                    <span className="text-slate-400 group-open:text-[#84CC16]">+</span>
                  </summary>
                  <p className="px-6 pb-5 leading-7 text-slate-300">{answer}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </section>
    </>
  );
}
