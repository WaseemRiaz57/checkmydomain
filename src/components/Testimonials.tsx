import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Alex Rivera",
    role: "Founder, CloudSync",
    initials: "AR",
    quote:
      "Found my startup's name in under 5 minutes. The AI suggestions were actually creative, not just random words.",
  },
  {
    name: "Sarah Jenkins",
    role: "CEO, Nexus Labs",
    initials: "SJ",
    quote:
      "The .io domain check was lightning fast. Saved me hours of searching on various registrars manually.",
  },
  {
    name: "Mark Thompson",
    role: "Freelance Designer",
    initials: "MT",
    quote:
      "I was stuck on a name for weeks. This tool gave me the spark I needed. Highly recommend the Pro version for advanced TLDs.",
  },
];

function StarRating() {
  return (
    <div className="flex gap-1 text-yellow-500 mb-6">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-5 w-5 fill-yellow-500" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-6 bg-lime/5">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-lime font-bold tracking-widest uppercase text-sm mb-4">
            Trusted by 10,000+ entrepreneurs
          </p>
          <h2 className="text-3xl font-extrabold text-white">
            Join the community of founders
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div key={t.name} className="p-8 glass-card !rounded-3xl">
              <StarRating />
              <p className="text-slate-300 italic mb-8">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-4">
                {/* Avatar with initials */}
                <div className="w-12 h-12 rounded-full bg-lime/20 border border-lime/30 flex items-center justify-center text-lime font-bold text-sm">
                  {t.initials}
                </div>
                <div>
                  <p className="text-white font-bold">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
