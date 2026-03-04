import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function CTA() {
  return (
    <section className="px-6 py-12">
      <div className="max-w-5xl mx-auto rounded-3xl bg-lime px-8 py-16 md:py-20 text-center">
        <h2 className="text-3xl md:text-5xl font-extrabold text-dark-bg mb-4 leading-tight">
          Ready to find your perfect domain?
        </h2>
        <p className="text-dark-bg/70 text-base md:text-lg max-w-xl mx-auto mb-10">
          Join thousands of founders who launched faster with AI-powered domain
          discovery. It&apos;s free to start.
        </p>
        <Link
          href="/tool"
          className="inline-flex items-center gap-2 bg-dark-bg text-lime px-8 py-4 rounded-xl font-bold text-base hover:bg-dark-bg/90 transition-all"
        >
          Start Searching Now <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
    </section>
  );
}
