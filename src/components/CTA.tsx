import Link from "next/link";

export default function CTA() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative z-10 bg-lime px-4 py-24 text-lime-ink sm:px-6 lg:py-36"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
        <div>
          <h2
            id="cta-heading"
            className="max-w-[9em] text-[clamp(3.25rem,10vw,9rem)] font-extrabold leading-[0.86] [font-stretch:64%]"
          >
            Tell us about your business.
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-lime-ink/80">
            A few lines is enough: what you do, where you are, and what you
            want the website to change.
          </p>
        </div>
        <Link href="/contact" className="btn btn-ink shrink-0 focus-visible:outline-paper">
          Start a project
        </Link>
      </div>
    </section>
  );
}
