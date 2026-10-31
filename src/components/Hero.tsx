import Link from "next/link";
import HeroSearch from "@/components/HeroSearch";
import NameBoard from "@/components/NameBoard";

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-14 sm:px-6 md:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-28 lg:pt-28">
        <div>
          <h1
            id="hero-heading"
            className="text-balance text-[2.6rem] font-extrabold leading-[1.02] tracking-[-0.035em] text-white sm:text-6xl lg:text-[4.5rem]"
          >
            Find a business name that still has its domain.
          </h1>

          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-slate-300">
            Describe your business. CheckMyDomain suggests brandable names with
            AI, then checks .com, .ai, .io and more in the same step.
          </p>

          <div className="mt-9">
            <HeroSearch />
          </div>

          <p className="mt-6 text-sm text-slate-400">
            Free, no signup. Already have names?{" "}
            <Link
              href="/domain-checker"
              className="font-medium text-slate-200 underline decoration-lime/50 decoration-2 underline-offset-4 transition-colors hover:text-lime hover:decoration-lime"
            >
              Check many at once
            </Link>
            .
          </p>
        </div>

        <NameBoard />
      </div>
    </section>
  );
}
