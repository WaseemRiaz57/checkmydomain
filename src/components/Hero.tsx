import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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

          <div className="mt-9 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <Link
              href="/tool"
              className="group inline-flex items-center gap-2 rounded-xl bg-lime px-6 py-3.5 text-base font-bold text-dark-bg transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_0_0_rgba(204,255,0,0.25)] active:translate-y-0 active:shadow-none"
              aria-label="Generate business names and check matching domains"
            >
              Generate business names
              <ArrowUpRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="/domain-checker"
              className="text-[0.95rem] font-medium text-slate-200 underline decoration-lime/50 decoration-2 underline-offset-[6px] transition-colors hover:text-lime hover:decoration-lime"
            >
              Already have names? Check many at once
            </Link>
          </div>

          <p className="mt-6 text-sm text-slate-400">
            Free, no signup. Popular and custom extensions.
          </p>
        </div>

        <NameBoard />
      </div>
    </section>
  );
}
