import Link from "next/link";
import PageShell from "@/components/PageShell";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Cookie Policy | CheckMyDomain",
  description:
    "How CheckMyDomain uses cookies, what they are for, and how you can manage them in your browser.",
  path: "/cookie-policy",
});

export const dynamic = "force-static";

export default function CookiePolicyPage() {
  return (
    <PageShell
      title="Cookie Policy"
      intro={
        <>
          This Cookie Policy explains what cookies are, how we use them, and the choices you have when visiting CheckMyDomain.
        </>
      }
    >
      <h2>What Are Cookies?</h2>
      <p>
        Cookies are small text files stored on your browser to help websites remember your preferences, maintain sessions, and improve performance.
      </p>

      <h2>How We Use Cookies</h2>
      <ul>
        <li>Essential cookies for authentication and session continuity.</li>
        <li>Performance cookies for understanding product usage trends.</li>
        <li>Preference cookies to remember UI and workflow settings.</li>
      </ul>

      <h2>Managing Cookies</h2>
      <p>
        You can manage or delete cookies from your browser settings. Disabling essential cookies may impact core product functionality.
      </p>
      <p>
        <Link href="/tool">AI Name Generator</Link> · <Link href="/domain-checker">Domain Checker</Link>
      </p>
    </PageShell>
  );
}
