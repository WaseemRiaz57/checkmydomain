import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "Careers | CheckMyDomain" },
  description: "Join CheckMyDomain and help build the future of AI-powered naming.",
  robots: { index: false, follow: true },
};

export const dynamic = "force-static";

export default function CareersPage() {
  return (
    <section className="min-h-screen bg-[#121212] text-white px-4">
      <div className="max-w-4xl mx-auto py-16 text-center">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">Careers</h1>
        <p className="text-neutral-300 text-lg mb-8">
          We are currently brewing amazing content. Check back soon!
        </p>
        <Link
          href="/"
          className="inline-flex items-center rounded-lg bg-lime-500 px-6 py-3 font-semibold text-black hover:bg-lime-400 transition-colors"
        >
          Return Home
        </Link>
      </div>
    </section>
  );
}
