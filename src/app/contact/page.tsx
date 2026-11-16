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
    label: "New projects",
    email: "partnerships@checkmydomain.com",
    subject: "New website project",
    note: "Tell us what your business does, where it is and what you want the website to change.",
  },
  {
    label: "Support",
    email: "support@checkmydomain.com",
    subject: "",
    note: "Help with domain checks or the name generator.",
  },
  {
    label: "Partnerships",
    email: "partnerships@checkmydomain.com",
    subject: "",
    note: "Business and partnership questions.",
  },
];

export default function ContactPage() {
  return (
    <PageShell
      title="Contact us"
      intro="Starting a website project, or need help with domain checks, account issues, or partnership opportunities? Email the team directly. We usually reply within 1 business day."
    >
      <div className="not-prose mt-8 grid gap-4 sm:grid-cols-2">
        {contacts.map((c) => (
          <a
            key={c.label}
            href={`mailto:${c.email}${c.subject ? `?subject=${encodeURIComponent(c.subject)}` : ""}`}
            className="group panel p-6 transition-colors hover:border-lime/50"
          >
            <h2 className="text-xl font-bold text-ink">{c.label}</h2>
            <p className="mt-1 text-sm text-muted">{c.note}</p>
            <p className="mt-6 break-all font-semibold text-lime underline-offset-4 group-hover:underline">
              {c.email}
            </p>
          </a>
        ))}
      </div>
    </PageShell>
  );
}
