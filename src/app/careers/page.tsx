import PageShell from "@/components/PageShell";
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
    <PageShell
      title="Careers"
      intro="We are currently brewing amazing content. Check back soon!"
    >
      <Link
        href="/"
        className="mt-6 inline-flex items-center rounded-xl bg-lime px-6 py-3 font-bold text-dark-bg no-underline transition-transform hover:-translate-y-0.5"
      >
        Return home
      </Link>
    </PageShell>
  );
}
