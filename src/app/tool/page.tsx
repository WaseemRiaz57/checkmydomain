import ToolClient from "@/components/tool/ToolClient";
import Link from "next/link";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Free AI Business Name Generator with Domain Check | CheckMyDomain",
  description:
    "Free business name generator with domain check: describe your brand, get AI name ideas, and instantly check domain availability across .com, .ai and .io. No signup.",
  path: "/tool",
});

export const dynamic = "force-static";

const faqs = [
  {
    question: "Is the AI business name generator free?",
    answer:
      "Yes. Generating names and checking domains on CheckMyDomain is free, and no signup is required.",
  },
  {
    question: "Which extensions can I check?",
    answer:
      "Popular extensions including .com, .ai, .io and .co are built in, and you can add a custom extension.",
  },
  {
    question: "Does CheckMyDomain register the domain for me?",
    answer:
      "No. CheckMyDomain generates names and checks availability. Registration happens with a registrar, and the results link you to registration providers.",
  },
  {
    question: "Does an available domain mean the name is safe to use as a brand?",
    answer:
      "No. Domain availability is not a trademark check. Run a proper trademark search for your market before committing to a name.",
  },
  {
    question: "What is a domain suggestion tool?",
    answer:
      "A domain suggestion tool suggests brandable business names and instantly checks whether matching domains are available, so founders do not fall in love with a name they cannot own online. CheckMyDomain's domain suggestion approach starts from a short business description, generates brandable ideas, and checks matching domains using RDAP, free and without signup.",
  },
  {
    question: "How is an AI domain checker different from a normal domain search?",
    answer:
      "A normal search checks one name at a time, while CheckMyDomain's AI domain checker generates many brandable ideas from a business description and checks their availability together using RDAP. It is free, requires no signup, and does not register domains itself.",
  },
  {
    question: "What is a business name generator with domain check?",
    answer:
      "It is a tool that turns a short description of a brand into brandable name ideas and then checks whether matching domains are available across extensions like .com, .ai and .io, so a founder does not fall in love with a name they cannot own online.",
  },
  {
    question: "How do I check domain availability for a business name?",
    answer:
      "Describe the brand, get name ideas, then check each name across the extensions that matter. Confirm the final result with a registrar before paying, because availability can change and an available domain is not a trademark check.",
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

export default function ToolPage() {
  return (
    <>
      <ToolClient />

      <section
        className="border-t border-rule px-4 py-20 text-ink sm:px-6 md:py-24"
        aria-labelledby="tool-guide-heading"
      >
        <div className="mx-auto max-w-6xl">
          <div className="max-w-5xl space-y-12 text-ink-2 [&_p]:max-w-prose">
            <div>
              <h2
                id="tool-guide-heading"
                className="mb-5 text-4xl font-bold tracking-[-0.02em] text-ink sm:text-5xl"
              >
                How the AI business name generator works
              </h2>
              <ol className="list-decimal space-y-3 pl-5 text-lg leading-8 marker:font-semibold marker:text-lime">
                <li>
                  <strong className="font-semibold text-ink">
                    Describe your brand.
                  </strong>{" "}
                  Tell the generator about your business, your values and your
                  industry in your own words.
                </li>
                <li>
                  <strong className="font-semibold text-ink">
                    Get brandable name ideas.
                  </strong>{" "}
                  The AI suggests names based on your description, not random
                  word combinations.
                </li>
                <li>
                  <strong className="font-semibold text-ink">
                    Check the domains.
                  </strong>{" "}
                  Check each name across the extensions that matter to you,
                  including .com, .ai and .io, or add a custom extension.
                  Availability is checked using RDAP. For bulk availability
                  checks, use the{" "}
                  <Link
                    href="/domain-checker"
                    className="font-semibold text-lime underline decoration-lime/40 underline-offset-4 hover:decoration-lime"
                  >
                    bulk domain checker
                  </Link>
                  .
                </li>
                <li>
                  <strong className="font-semibold text-ink">
                    Register with a registrar.
                  </strong>{" "}
                  When a name works, open a registration provider from the
                  results and register it there. CheckMyDomain does not
                  register domains itself.
                </li>
              </ol>
            </div>

            <div>
              <h2 className="mb-5 text-4xl font-bold tracking-[-0.02em] text-ink sm:text-5xl">
                What makes a name brandable?
              </h2>
              <p className="text-lg leading-8">
                A brandable name is short, easy to say and spell, and does not
                box your business into one product. When you compare the
                generated names, say each one out loud, type it from memory,
                and check it on more than one extension. A name that survives
                those three tests is usually stronger than a clever name
                nobody can spell.
              </p>
            </div>
          </div>

          <section className="mt-20 max-w-5xl [&_p]:max-w-prose" aria-labelledby="tool-faq-heading">
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify(faqJsonLd).replace(/</g, "\u003c"),
              }}
            />
            <h2 id="tool-faq-heading" className="mb-8 text-3xl font-bold text-ink">
              Frequently asked questions
            </h2>
            <div className="border-t border-rule">
              {faqs.map(({ question, answer }) => (
                <details
                  key={question}
                  className="group border-b border-rule open:bg-transparent"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold text-ink">
                    <span>{question}</span>
                    <span className="text-muted group-open:text-lime">+</span>
                  </summary>
                  <p className="pb-5 leading-7 text-ink-2">{answer}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </section>
    </>
  );
}
