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
      <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 pb-20 pt-14 sm:px-6 md:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-28 lg:pt-20">
        <div>
          <h1
            id="hero-heading"
            className="text-balance text-[2.4rem] font-extrabold leading-[1.02] tracking-[-0.035em] text-white sm:text-6xl lg:text-[4rem]"
          >
            Generate a business name. Check if its domain is available.
          </h1>

          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-slate-300">
            Two free tools in one place: AI name ideas from your description,
            and a domain checker for any name you already have.
          </p>

          <div className="mt-9">
            <HeroPanel />
          </div>

          <p className="mt-6 text-sm text-slate-400">
            Free, no signup. Need to check a whole shortlist?{" "}
            <Link
              href="/domain-checker"
              className="font-medium text-slate-200 underline decoration-lime/50 decoration-2 underline-offset-4 transition-colors hover:text-lime hover:decoration-lime"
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
