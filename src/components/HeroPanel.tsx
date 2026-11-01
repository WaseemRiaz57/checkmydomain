"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

const TABS = [
  {
    id: "generate",
    label: "Generate names",
    action: "/tool",
    field: "q",
    inputLabel: "Describe your business",
    placeholder: "e.g. Online pottery classes for beginners",
    button: "Generate names",
    hint: "AI suggests brandable names, then you check which domains are free.",
    examples: ["Online pottery classes", "Eco-friendly dog treats", "Bookkeeping for freelancers"],
  },
  {
    id: "check",
    label: "Check a domain",
    action: "/domain-checker",
    field: "name",
    inputLabel: "Type a name you already have",
    placeholder: "e.g. yourbrand or yourbrand.com",
    button: "Check availability",
    hint: "See if it is free on .com, .ai, .io and more, with no signup.",
    examples: ["northstar", "pixelpress", "greenleaf"],
  },
] as const;

export default function HeroPanel() {
  const [active, setActive] = useState<(typeof TABS)[number]["id"]>("generate");
  const [values, setValues] = useState({ generate: "", check: "" });
  const tab = TABS.find((t) => t.id === active)!;
  const value = values[active];

  return (
    <div className="w-full max-w-xl">
      <div
        role="tablist"
        aria-label="Choose what to do"
        className="mb-3 inline-flex rounded-xl border border-white/10 bg-white/[0.03] p-1"
      >
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={active === t.id}
            aria-controls="hero-panel"
            type="button"
            onClick={() => setActive(t.id)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
              active === t.id
                ? "bg-lime text-dark-bg"
                : "text-slate-300 hover:text-white"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <form
        id="hero-panel"
        role="tabpanel"
        aria-labelledby={`tab-${active}`}
        action={tab.action}
        method="get"
      >
        <label htmlFor="hero-input" className="mb-2 block text-sm font-medium text-slate-300">
          {tab.inputLabel}
        </label>
        <div className="flex flex-col gap-2 rounded-2xl border border-white/15 bg-white/[0.04] p-2 transition-colors focus-within:border-lime sm:flex-row">
          <input
            key={active}
            id="hero-input"
            name={tab.field}
            value={value}
            onChange={(e) => setValues((v) => ({ ...v, [active]: e.target.value }))}
            placeholder={tab.placeholder}
            maxLength={300}
            autoComplete="off"
            className="min-w-0 flex-1 bg-transparent px-3 py-3 text-base text-white placeholder:text-slate-500 focus:outline-none"
          />
          <button
            type="submit"
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-lime px-5 py-3 font-bold text-dark-bg transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
          >
            {tab.button}
            <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </div>

        <p className="mt-3 text-sm text-slate-400">{tab.hint}</p>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-sm text-slate-400">Try:</span>
          {tab.examples.map((ex) => (
            <button
              key={ex}
              type="button"
              onClick={() => setValues((v) => ({ ...v, [active]: ex }))}
              className="rounded-full border border-white/10 px-3 py-1.5 text-sm text-slate-300 transition-colors hover:border-lime/60 hover:text-lime"
            >
              {ex}
            </button>
          ))}
        </div>
      </form>
    </div>
  );
}
