import Link from "next/link";

const tools = [
  {
    id: "name-generator",
    title: "Generate business names",
    lead: "Describe what you are building and get brandable name ideas.",
    points: [
      "Short, pronounceable names, not keyword stuffing",
      "Choose the industry and the vibe you want",
      "Keep the ones you like and regenerate for more",
    ],
    href: "/tool",
    cta: "Open the name generator",
  },
  {
    id: "domain-checker",
    title: "Check domain availability",
    lead: "Type any name and see which extensions are free.",
    points: [
      "Check .com, .ai, .io and more, or add a custom extension",
      "Check a whole shortlist at once",
      "Open a registrar when a domain is worth having",
    ],
    href: "/domain-checker",
    cta: "Open the domain checker",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="sheet px-4 pb-24 pt-20 sm:px-6 lg:pb-36 lg:pt-32"
    >
      <div className="mx-auto max-w-6xl">
        <h2 id="features-heading" className="display max-w-[12em]">
          Two tools. Use one, or use both.
        </h2>

        <div className="mt-14 border-t-2 border-bone-ink lg:mt-20">
          {tools.map((t) => (
            <article
              key={t.id}
              id={t.id}
              className="service grid gap-6 border-b border-bone-rule py-9 md:grid-cols-[1.15fr_1fr] md:gap-12 md:py-12"
            >
              <h3 className="service-name text-[clamp(2.5rem,6vw,5.25rem)] font-extrabold leading-[0.9]">
                {t.title}
              </h3>
              <div>
                <p className="max-w-md text-lg leading-relaxed">{t.lead}</p>
                <ul className="mt-5 max-w-md space-y-2.5 text-bone-ink/80">
                  {t.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-bone-ink" />
                      {p}
                    </li>
                  ))}
                </ul>
                <Link href={t.href} className="btn btn-dark mt-8">
                  {t.cta}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
