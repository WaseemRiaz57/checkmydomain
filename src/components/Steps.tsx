import { PenLine, Brain, BadgeCheck } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: PenLine,
    title: "Describe",
    description:
      "Tell us about your brand, values, and industry in your own words.",
  },
  {
    number: "02",
    icon: Brain,
    title: "AI Suggests",
    description:
      "Our AI suggests a set of brandable names based on your description.",
  },
  {
    number: "03",
    icon: BadgeCheck,
    title: "Check Availability",
    description:
      "Check each selected name across the domain extensions that matter to you.",
  },
];

export default function Steps() {
  return (
    <section id="steps" className="py-24 px-6 border-t border-lime/10">
      <div className="max-w-7xl mx-auto">
        {/* Section heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Three Simple Steps
          </h2>
          <div className="h-1.5 w-20 bg-lime mx-auto rounded-full" />
        </div>

        {/* Step cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div
              key={step.number}
              className="relative p-8 rounded-3xl bg-slate-800/20 border border-slate-700/50 group hover:border-lime/40 transition-all"
            >
              {/* Number badge */}
              <span className="absolute -top-4 -left-4 w-12 h-12 rounded-2xl bg-lime flex items-center justify-center text-dark-bg font-black text-xl shadow-lg shadow-lime/30">
                {step.number}
              </span>

              <div className="mt-4 mb-6">
                <step.icon className="h-10 w-10 text-lime" />
              </div>

              <h3 className="text-xl font-bold text-white mb-3">
                {step.title}
              </h3>
              <p className="text-slate-400 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
