"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

const EXAMPLES = [
  "Online pottery classes",
  "Eco-friendly dog treats",
  "Bookkeeping for freelancers",
];

export default function HeroSearch() {
  const [value, setValue] = useState("");

  return (
    <form action="/tool" method="get" className="w-full max-w-xl">
      <label htmlFor="hero-q" className="mb-2 block text-sm font-medium text-slate-300">
        What are you building?
      </label>
      <div className="flex flex-col gap-2 rounded-2xl border border-white/15 bg-white/[0.04] p-2 transition-colors focus-within:border-lime sm:flex-row">
        <input
          id="hero-q"
          name="q"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="e.g. Online pottery classes for beginners"
          maxLength={300}
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent px-3 py-3 text-base text-white placeholder:text-slate-500 focus:outline-none"
        />
        <button
          type="submit"
          className="group inline-flex items-center justify-center gap-2 rounded-xl bg-lime px-5 py-3 font-bold text-dark-bg transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
        >
          Find names
          <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </button>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-sm text-slate-400">Try:</span>
        {EXAMPLES.map((ex) => (
          <button
            key={ex}
            type="button"
            onClick={() => setValue(ex)}
            className="rounded-full border border-white/10 px-3 py-1.5 text-sm text-slate-300 transition-colors hover:border-lime/60 hover:text-lime"
          >
            {ex}
          </button>
        ))}
      </div>
    </form>
  );
}
