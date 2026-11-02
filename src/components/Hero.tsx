import Link from "next/link";
import HeroPanel from "@/components/HeroPanel";
import NameBoard from "@/components/NameBoard";

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-12 px-4 pb-12 pt-14 sm:px-6 md:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-16 lg:pt-20">
        <div>
          <h1
            id="hero-heading"
            className="text-balance text-[2.4rem] font-extrabold leading-[1.02] tracking-[-0.035em] text-ink sm:text-6xl lg:text-7xl"
          >
            Name your business, then check its domain.
          </h1>

          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-ink-2">
            Get AI name ideas from a short description, or check any name you
            already have.
          </p>

          <div className="mt-9">
            <HeroPanel />
          </div>

          <p className="mt-6 text-sm text-muted">
            Free, no signup. Need to check a whole shortlist?{" "}
            <Link
              href="/domain-checker"
              className="font-medium text-ink underline decoration-lime/50 decoration-2 underline-offset-4 transition-colors hover:text-lime hover:decoration-lime"
            >
              Use the bulk checker
            </Link>
            .
          </p>
        </div>

        <div className="lg:pt-6">
          <NameBoard />
        </div>
      </div>
    </section>
  );
}
