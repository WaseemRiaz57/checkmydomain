import Link from "next/link"; import PageShell from "@/components/PageShell";
import { createPageMetadata } from "@/lib/seo";

const faqs = [
  {
    question: "Can CheckMyDomain generate business names and check domains?",
    answer:
      "Yes. Describe your business in the AI name generator, choose the ideas you like, and check matching domains across selected extensions.",
  },
  {
    question: "Do I need an account to use the tools?",
    answer:
      "No. You can generate business names and run domain checks without signing up.",
  },
  {
    question: "Should I confirm an available domain before registering it?",
    answer:
      "Yes. Domain status can change, so confirm availability, registration price, and renewal terms with a registrar before purchase.",
  },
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
  {     question: "How does CheckMyDomain generate names?",     answer:       "It uses your business context and AI prompts powered by Groq-hosted Llama models to produce relevant, brandable naming options.",   },   {     question: "How does domain availability work?",     answer:       "We use DNS lookups followed by an RDAP fallback to estimate the status of selected names and extensions. Final availability should be confirmed with a registrar.",   },   {     question: "Who is this tool for?",     answer:       "Founders, marketers, creators, and teams who need reliable naming ideas and domain checks in one flow.",   },   {     question: "Is there one platform for product naming and domain availability checks?",     answer:       "Yes — CheckMyDomain combines AI product naming with domain status checks in a single workflow, so founders don't need separate tools.",   }, ];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export const metadata = createPageMetadata({
  title: "Domain Checker & Business Name Generator FAQ | CheckMyDomain",
  description:
    "Answers about the free bulk domain availability checker, AI business name generator with domain check, extensions, accuracy and registration.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <PageShell
      title="Frequently Asked Questions"
      intro="Answers about the AI business name generator, domain availability and registration."
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {faqs.map((faq) => (
        <section key={faq.question}>
          <h2>{faq.question}</h2>
          <p>{faq.answer}</p>
        </section>
      ))}
    <p>Try the <Link href="/domain-checker">bulk domain availability checker</Link> or the <Link href="/tool">business name generator with domain check</Link>.</p></PageShell>
  );
}
