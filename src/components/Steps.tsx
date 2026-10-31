const steps = [
  {
    title: "Describe",
    description: "Write what you're building in a sentence or two.",
    sample: "Subscription coffee for night-shift nurses",
  },
  {
    title: "Pick names",
    description: "Read the AI suggestions and keep the ones you like.",
    sample: "Nightcap Roasters, Graveyard Grind, Dawnshift",
  },
  {
    title: "Check domains",
    description: "See which extensions are open for each name you kept.",
    sample: "nightcaproasters.co is open",
  },
];

export default function Steps() {
  return (
    <section
      id="steps"
      aria-labelledby="steps-heading"
      className="border-t border-white/10 px-4 py-24 sm:px-6 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <h2
          id="steps-heading"
          className="max-w-2xl text-balance text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl"
        >
          From a rough idea to a name you can register.
        </h2>

        <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-0">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="relative md:border-l md:border-white/10 md:px-8 md:first:border-l-0 md:first:pl-0"
            >
              <span
                aria-hidden="true"
                className="font-display text-7xl font-extrabold leading-none tracking-tighter text-white/10 sm:text-8xl"
              >
                {i + 1}
              </span>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight text-white">
                {s.title}
              </h3>
              <p className="mt-2 max-w-xs leading-relaxed text-slate-400">
                {s.description}
              </p>
              <p className="mt-5 max-w-xs rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-3 text-sm text-slate-300">
                <span className="text-slate-500">e.g. </span>
                {s.sample}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
