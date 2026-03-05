const faqs = [
  {
    question: "What is CheckMyDomain?",
    answer:
      "CheckMyDomain is an AI-powered business name generator and bulk domain availability checker. We help founders and marketers brainstorm brandable names and instantly verify if the domains are available.",
  },
  {
    question: "How does the Bulk Domain Checker work?",
    answer:
      "You can enter multiple brand names at once and instantly check their availability across 15+ domain extensions (like .com, .ai, .io, .pk) simultaneously, saving you hours of manual searching.",
  },
  {
    question: "Is the AI business name generator free?",
    answer:
      "Yes, our AI naming tool and domain checker are 100% free to use. No sign-up, credit card, or hidden fees are required.",
  },
  {
    question: "Which domain extensions do you support?",
    answer:
      "We support a wide range of global and tech extensions by default, including .com, .net, .org, .ai, .io, and country-specific TLDs like .us, .uk, .de, .fr, .it ,ca, .jp, .br, in and .pk. You can also add your own custom extensions dynamically!",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-24 px-6" aria-labelledby="faq-heading">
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
                <span className="text-slate-500 group-open:text-lime transition-colors">+</span>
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
