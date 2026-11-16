import Link from "next/link";

const homeFaqs = [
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
      className="relative z-10 border-t border-rule bg-paper px-4 py-24 sm:px-6 lg:py-36"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <h2 id="faq-heading" className="display text-ink">
            Questions people ask before they start.
          </h2>
          <p className="mt-6 text-ink-2">
            More answers in the{" "}
            <Link
              href="/faq"
              className="font-semibold text-ink underline decoration-lime decoration-2 underline-offset-4 hover:text-lime"
            >
              full FAQ
            </Link>
            .
          </p>
        </div>

        <div className="border-t-2 border-ink">
          {homeFaqs.map((faq) => (
            <details key={faq.question} className="group border-b border-rule">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-xl font-bold leading-snug text-ink transition-colors marker:content-[''] hover:text-lime [&::-webkit-details-marker]:hidden">
                <span>{faq.question}</span>
                <span
                  aria-hidden="true"
                  className="relative h-5 w-5 shrink-0 text-muted transition-[color,transform] duration-300 group-open:rotate-90 group-open:text-lime"
                >
                  <span className="absolute left-0 top-1/2 h-0.5 w-5 -translate-y-1/2 bg-current" />
                  <span className="absolute left-1/2 top-0 h-5 w-0.5 -translate-x-1/2 bg-current transition-transform duration-300 group-open:scale-y-0" />
                </span>
              </summary>
              <p className="max-w-prose pb-7 text-[1.0625rem] leading-relaxed text-ink-2">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
