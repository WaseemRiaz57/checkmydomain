import ScrollProgress from "@/components/ScrollProgress";

const steps = [
  {
    title: "Talk",
    body: "A call, or a visit if you are close by. We learn what you sell, who buys it and what the site has to do for you.",
  },
  {
    title: "Plan",
    body: "You get a written scope, a page plan and a quote for your project. Nothing is built until you have agreed to it.",
  },
  {
    title: "Build",
    body: "Design and code move together. You follow along on a working preview on your own phone, not a slideshow.",
  },
  {
    title: "Launch and look after",
    body: "We connect your domain, submit the site to Google and stay on for updates, fixes and questions.",
  },
];

export default function Steps() {
  return (
    <ScrollProgress
      id="process"
      mode="pass"
      steps={[0.12, 0.36, 0.6, 0.84]}
      labelledBy="process-heading"
      className="relative z-10 bg-paper px-4 py-24 sm:px-6 lg:py-36"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 id="process-heading" className="display text-ink">
            How a project runs, start to open door.
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-2">
            Four steps, in this order, with one person to talk to the whole
            way through.
          </p>
        </div>

        <div className="relative">
          <span aria-hidden="true" className="absolute bottom-6 left-[1.4375rem] top-6 w-px bg-rule" />
          <span aria-hidden="true" className="rail absolute bottom-6 left-[1.4375rem] top-6 w-px bg-lime" />
          <ol className="relative space-y-12 lg:space-y-16">
            {steps.map((s, i) => (
              <li key={s.title} className="step grid grid-cols-[3rem_1fr] gap-5 sm:gap-8">
                <span
                  aria-hidden="true"
                  className="step-mark flex h-12 w-12 items-center justify-center rounded-full border border-rule bg-lime text-lg font-extrabold text-lime-ink"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-3xl font-extrabold leading-none text-ink [font-stretch:68%] sm:text-4xl">
                    {s.title}
                  </h3>
                  <p className="mt-3 max-w-md leading-relaxed text-ink-2">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </ScrollProgress>
  );
}
