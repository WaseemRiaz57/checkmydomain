const features = [
  {
    title: "Names that sound like brands",
    description:
      "The generator reads your description and returns short, pronounceable names, not keyword stuffing.",
  },
  {
    title: "Availability beside every name",
    description:
      "See which extensions are open for each idea before you get attached to it.",
  },
  {
    title: "Your extensions, not ours",
    description:
      "Pick .com, .ai, .io and more, or type in a custom one if your industry has its own.",
  },
  {
    title: "A clear way to register",
    description:
      "When a domain is worth having, open a registrar from the result and finish there.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="px-4 py-24 sm:px-6 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <h2
          id="features-heading"
          className="text-balance text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl lg:sticky lg:top-32 lg:self-start"
        >
          One tool instead of a dozen browser tabs.
        </h2>

        <dl className="divide-y divide-white/10 border-y border-white/10">
          {features.map((f) => (
            <div
              key={f.title}
              className="group grid gap-2 py-7 transition-colors sm:grid-cols-[14rem_1fr] sm:gap-8 sm:py-8"
            >
              <dt className="font-display text-xl font-semibold tracking-tight text-white transition-colors group-hover:text-lime">
                {f.title}
              </dt>
              <dd className="max-w-prose leading-relaxed text-slate-400">
                {f.description}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
