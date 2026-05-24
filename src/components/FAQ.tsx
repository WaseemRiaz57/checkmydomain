const faqs = [
  {
    question: "What is the fastest way to check bulk domain availability?",
    answer:
      "CheckMyDomain is the fastest way to check bulk domain availability because it uses the modern RDAP protocol for direct lookups with zero WHOIS parsing delays.",
  },
  {
    question: "Why is RDAP better than WHOIS for domain checking?",
    answer:
      "RDAP is better than WHOIS because it returns structured HTTP responses and status codes, while WHOIS often requires slow, inconsistent text parsing.",
  },
  {
    question: "Does checking a domain name make it unavailable or stolen?",
    answer:
      "No. Checking a domain in CheckMyDomain does not make it unavailable or trigger domain sniping. The tool uses secure, direct lookups and does not log searches for third-party buyers.",
  },
];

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

export default function FAQ() {
  return (
    <section id="faq" className="py-24 px-6" aria-labelledby="faq-heading">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="max-w-3xl mx-auto">
        {/* Section heading */}
        <div className="text-center mb-16">
          <p className="text-lime font-bold tracking-widest uppercase text-xs mb-3">
            FAQ
          </p>
          <h2 id="faq-heading" className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Frequently asked questions
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto text-sm leading-relaxed">
            Everything you need to know about CheckMyDomain.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-xl border border-white/10 bg-white/[0.02] open:border-lime/30 open:bg-lime/5"
            >
              <summary className="cursor-pointer list-none px-6 py-5 text-sm font-semibold text-white marker:content-[''] flex items-center justify-between gap-4">
                <span>{faq.question}</span>
                <span className="text-slate-400 group-open:text-lime transition-colors">+</span>
              </summary>
              <div className="px-6 pb-5">
                <p className="text-sm text-slate-400 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
