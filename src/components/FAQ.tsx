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
];

export default function FAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-white/10 px-4 py-24 sm:px-6 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <h2
          id="faq-heading"
          className="text-balance text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl"
        >
          Questions people ask before they start.
        </h2>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {faqs.map((faq) => (
            <details key={faq.question} className="group py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-lg font-semibold tracking-tight text-white marker:content-[''] [&::-webkit-details-marker]:hidden">
                <span>{faq.question}</span>
                <span
                  aria-hidden="true"
                  className="relative h-5 w-5 shrink-0 text-slate-400 transition-colors group-open:text-lime"
                >
                  <span className="absolute left-0 top-1/2 h-0.5 w-5 -translate-y-1/2 bg-current" />
                  <span className="absolute left-1/2 top-0 h-5 w-0.5 -translate-x-1/2 bg-current transition-transform duration-200 group-open:scale-y-0" />
                </span>
              </summary>
              <p className="max-w-prose pb-6 leading-relaxed text-slate-400">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
