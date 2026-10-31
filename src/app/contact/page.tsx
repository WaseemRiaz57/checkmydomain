import PageShell from "@/components/PageShell";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact CheckMyDomain | Support & Partnerships",
  description:
    "Contact the CheckMyDomain team for support, feedback or partnership questions about the free AI business name generator and domain checker.",
  path: "/contact",
});

export const dynamic = "force-static";

const contacts = [
  {
    label: "Support",
    email: "support@checkmydomain.com",
    note: "Help with domain checks or the name generator.",
  },
  {
    label: "Partnerships",
    email: "partnerships@checkmydomain.com",
    note: "Business and partnership questions.",
  },
];

export default function ContactPage() {
  return (
    <PageShell
      title="Contact us"
      intro="Need help with domain checks, account issues, or partnership opportunities? Email the team directly. We usually reply within 1 business day."
    >
      <div className="not-prose mt-8 grid gap-4 sm:grid-cols-2">
        {contacts.map((c) => (
          <a
            key={c.email}
            href={`mailto:${c.email}`}
            className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-lime/50"
          >
            <p className="text-xl font-bold text-white">{c.label}</p>
            <p className="mt-1 text-sm text-slate-400">{c.note}</p>
            <p className="mt-6 break-all font-semibold text-lime underline-offset-4 group-hover:underline">
              {c.email}
            </p>
          </a>
        ))}
      </div>
    </PageShell>
  );
}
