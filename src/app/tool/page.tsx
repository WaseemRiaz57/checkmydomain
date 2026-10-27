import ToolClient from "@/components/tool/ToolClient";
import Link from "next/link";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "AI Business Name Generator and Domain Checker | CheckMyDomain",
  description:
    "Turn a short description of your brand into brandable name ideas with the free AI business name generator, then check matching domains across popular extensions.",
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
        className="border-t border-white/5 bg-[#0A0A0F] px-4 py-20 text-white sm:px-6"
        aria-labelledby="tool-guide-heading"
      >
        <div className="mx-auto max-w-4xl">
          <div className="space-y-12 text-slate-300">
            <div>
              <h2
                id="tool-guide-heading"
                className="mb-5 text-3xl font-bold tracking-tight text-white sm:text-4xl"
              >
                How the AI business name generator works
              </h2>
              <ol className="list-decimal space-y-3 pl-5 text-lg leading-8 marker:font-semibold marker:text-[#84CC16]">
                <li>
                  <strong className="font-semibold text-white">
                    Describe your brand.
                  </strong>{" "}
                  Tell the generator about your business, your values and your
                  industry in your own words.
                </li>
                <li>
                  <strong className="font-semibold text-white">
                    Get brandable name ideas.
                  </strong>{" "}
                  The AI suggests names based on your description, not random
                  word combinations.
                </li>
                <li>
                  <strong className="font-semibold text-white">
                    Check the domains.
                  </strong>{" "}
                  Check each name across the extensions that matter to you,
                  including .com, .ai and .io, or add a custom extension.
                  Availability is checked using RDAP. For bulk availability
                  checks, use the{" "}
                  <Link
                    href="/domain-checker"
                    className="font-semibold text-[#84CC16] underline decoration-[#84CC16]/40 underline-offset-4 hover:decoration-[#84CC16]"
                  >
                    bulk domain checker
                  </Link>
                  .
                </li>
                <li>
                  <strong className="font-semibold text-white">
                    Register with a registrar.
                  </strong>{" "}
                  When a name works, open a registration provider from the
                  results and register it there. CheckMyDomain does not
                  register domains itself.
                </li>
              </ol>
            </div>

            <div>
              <h2 className="mb-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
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

          <section className="mt-20" aria-labelledby="tool-faq-heading">
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify(faqJsonLd).replace(/</g, "\u003c"),
              }}
            />
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#84CC16]">
              FAQ
            </p>
            <h2 id="tool-faq-heading" className="mb-8 text-3xl font-bold text-white">
              Frequently asked questions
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
