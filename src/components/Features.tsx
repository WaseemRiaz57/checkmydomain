import { Sparkles, Gauge, Globe, Shield } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Instant AI Suggestions",
    description:
"Smart naming models in this business domain name generator understand your brand vision immediately.",
  },
  {
    icon: Gauge,
    title: "Domain Status Checks",
    description:
      "Compare generated names across your selected extensions before choosing a brand.",
  },
  {
    icon: Globe,
    title: "Flexible Extension Selection",
    description:
      "Check popular extensions such as .com, .ai, and .io, or add a custom extension.",
  },
  {
    icon: Shield,
    title: "Next-Step Links",
    description:
      "Open a registration provider after you find a domain worth pursuing.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="py-24 px-4 sm:px-6 border-y border-lime/5 bg-gradient-to-b from-transparent to-lime/5"
    >
      <div className="max-w-5xl mx-auto">
        <h2 id="features-heading" className="sr-only">
          Domain Search Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
          {features.map((feature) => (
            <div key={feature.title} className="flex items-start gap-5">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-lime/10 border border-lime/20 flex items-center justify-center shadow-[0_0_20px_rgba(204,255,0,0.1)]">
                <feature.icon className="h-6 w-6 text-lime" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
