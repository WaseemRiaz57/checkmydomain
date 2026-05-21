import { Sparkles, Gauge, Globe, Shield } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Instant AI Suggestions",
    description:
      "Smart naming models that understand your brand vision immediately.",
  },
  {
    icon: Gauge,
    title: "Real-time Availability",
    description:
      "Instant registrar verification ensures your domain is ready for purchase.",
  },
  {
    icon: Globe,
    title: "Global TLD Support",
    description:
      "Scanning 1,500+ extensions from .com to the latest .ai and .tech.",
  },
  {
    icon: Shield,
    title: "Secure Registration",
    description:
      "Direct links to trusted registrars with built-in fraud protection.",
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
