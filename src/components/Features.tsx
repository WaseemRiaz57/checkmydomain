import Link from "next/link";
import { ArrowRight } from "lucide-react";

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
      className="px-4 py-24 sm:px-6 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="features-heading"
          className="max-w-2xl text-balance text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-ink sm:text-5xl"
        >
          Two tools. Use one, or use both.
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {tools.map((t) => (
            <article
              key={t.id}
              id={t.id}
              className="flex flex-col rounded-card border border-rule bg-ink/[0.02] p-7 sm:p-9"
            >
              <h3 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                {t.title}
              </h3>
              <p className="mt-3 text-lg leading-relaxed text-ink-2">{t.lead}</p>
              <ul className="mt-6 space-y-3 text-muted">
                {t.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
                    {p}
                  </li>
                ))}
              </ul>
              <Link
                href={t.href}
                className="group mt-8 inline-flex items-center gap-2 self-start whitespace-nowrap rounded-card bg-lime px-4 py-3 text-sm font-bold sm:px-5 sm:text-base text-paper transition-transform duration-200 hover:-translate-y-0.5"
              >
                {t.cta}
                <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
