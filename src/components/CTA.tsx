import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function CTA() {
  return (
    <section className="px-4 pb-24 sm:px-6 lg:pb-32" aria-labelledby="cta-heading">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-[2rem] bg-lime px-6 py-12 sm:px-12 sm:py-16 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <h2
            id="cta-heading"
            className="text-balance text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] text-dark-bg sm:text-6xl"
          >
            Your name is probably still available.
          </h2>
          <p className="mt-4 max-w-md text-lg text-dark-bg/70">
            Describe your business and see what&apos;s open. It takes about a minute.
          </p>
        </div>
        <Link
          href="/tool"
          className="group inline-flex shrink-0 items-center gap-2 rounded-xl bg-dark-bg px-7 py-4 text-base font-bold text-lime transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-dark-bg"
        >
          Start searching
          <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
