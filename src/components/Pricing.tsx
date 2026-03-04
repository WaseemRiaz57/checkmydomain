import { Check, Zap } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Get started with AI-powered domain discovery.",
    features: [
      "5 AI name generations per day",
      "Check .com, .net, .org availability",
      "Basic brand suggestions",
      "Direct registrar links",
    ],
    cta: "Get Started Free",
    href: "/tool",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$15",
    period: "/month",
    description: "Unlimited power for serious founders.",
    features: [
      "Unlimited AI name generations",
      "All 1,500+ TLD extensions",
      "Advanced brand scoring",
      "Bulk domain checking",
      "Priority AI models",
      "Export results to CSV",
    ],
    cta: "Upgrade to Pro",
    href: "/signup",
    highlighted: true,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Section heading */}
        <div className="text-center mb-16">
          <p className="text-lime font-bold tracking-widest uppercase text-xs mb-3">
            Pricing
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto text-sm leading-relaxed">
            Start free and upgrade when you need more. No hidden fees, cancel
            anytime.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 flex flex-col ${
                plan.highlighted
                  ? "bg-lime text-dark-bg border-2 border-lime"
                  : "glass-card border border-white/10"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-dark-bg text-lime text-[10px] font-bold uppercase tracking-widest px-4 py-1 rounded-full border border-lime/30">
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h3
                  className={`text-lg font-bold mb-1 ${
                    plan.highlighted ? "text-dark-bg" : "text-white"
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`text-sm ${
                    plan.highlighted ? "text-dark-bg/70" : "text-slate-400"
                  }`}
                >
                  {plan.description}
                </p>
              </div>

              <div className="mb-6">
                <span
                  className={`text-4xl font-extrabold ${
                    plan.highlighted ? "text-dark-bg" : "text-white"
                  }`}
                >
                  {plan.price}
                </span>
                <span
                  className={`text-sm ml-1 ${
                    plan.highlighted ? "text-dark-bg/60" : "text-slate-500"
                  }`}
                >
                  {plan.period}
                </span>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check
                      className={`h-4 w-4 mt-0.5 flex-shrink-0 ${
                        plan.highlighted ? "text-dark-bg/80" : "text-lime"
                      }`}
                    />
                    <span
                      className={`text-sm ${
                        plan.highlighted ? "text-dark-bg/80" : "text-slate-300"
                      }`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href={plan.href}
                className={`w-full text-center py-3 rounded-xl font-semibold text-sm transition-all ${
                  plan.highlighted
                    ? "bg-dark-bg text-lime hover:bg-dark-bg/90"
                    : "bg-white/5 text-white border border-white/10 hover:bg-white/10"
                }`}
              >
                {plan.highlighted && (
                  <Zap className="inline h-4 w-4 mr-1.5 -mt-0.5" />
                )}
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
