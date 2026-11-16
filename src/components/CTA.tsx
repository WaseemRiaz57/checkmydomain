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
            className="max-w-[10em] text-[clamp(3.25rem,10vw,9rem)] font-extrabold leading-[0.86] [font-stretch:64%]"
          >
            Your name is probably still available.
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-lime-ink/80">
            Describe your business and see what&apos;s open. It takes about a minute.
          </p>
        </div>
        <Link href="/tool" className="btn btn-ink shrink-0 focus-visible:outline-paper">
          Start searching
        </Link>
      </div>
    </section>
  );
}
