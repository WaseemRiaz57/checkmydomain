"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How does the AI name generation work?",
    answer:
      "Our AI analyzes your brand description, industry, and values to generate unique, brandable domain names. It uses advanced language models to create names that are memorable, relevant, and available for registration.",
  },
  {
    question: "Is the domain availability check accurate?",
    answer:
      "Yes. We use RDAP (Registration Data Access Protocol) and DNS lookups to verify domain availability in real-time. Results reflect the current registration status directly from authoritative sources.",
  },
  {
    question: "Which domain extensions are supported?",
    answer:
      "The free plan supports popular extensions like .com, .net, and .org. The Pro plan unlocks all 1,500+ TLD extensions including .ai, .io, .tech, .dev, country-code TLDs, and more.",
  },
  {
    question: "Can I register a domain directly through CheckMyDomain?",
    answer:
      "We don't handle registration directly. Instead, we provide one-click links to trusted registrars like Namecheap where you can purchase your chosen domain instantly at the best available price.",
  },
  {
    question: "What happens when I hit the free plan limit?",
    answer:
      "Free users get 5 AI name generations per day. Once you reach the limit, you can upgrade to Pro for unlimited generations, or simply wait until the next day for your limit to reset.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Section heading */}
        <div className="text-center mb-16">
          <p className="text-lime font-bold tracking-widest uppercase text-xs mb-3">
            FAQ
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Frequently asked questions
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto text-sm leading-relaxed">
            Everything you need to know about CheckMyDomain.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`rounded-xl border transition-colors ${
                  isOpen
                    ? "border-lime/30 bg-lime/5"
                    : "border-white/10 bg-white/[0.02]"
                }`}
              >
                <button
                  onClick={() => toggle(index)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left"
                >
                  <span
                    className={`text-sm font-semibold pr-4 ${
                      isOpen ? "text-lime" : "text-white"
                    }`}
                  >
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 flex-shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-lime" : "text-slate-500"
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5">
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
