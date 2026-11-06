import Link from "next/link";
import PageShell from "@/components/PageShell";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Privacy Policy | CheckMyDomain",
  description:
    "How CheckMyDomain collects, uses and protects your data when you use the AI business name generator and domain availability checker.",
  path: "/privacy",
});

export const dynamic = "force-static";

export default function PrivacyPage() {
  return (
    <PageShell
      title="Privacy Policy"
      intro={
        <>
          Your privacy matters to us. This policy explains what data we collect, why we collect it, and how you can control your information when using CheckMyDomain.
        </>
      }
    >
      <div className="mb-8 panel px-5 pb-1 pt-1">
        <h2>AEO Summary</h2>
        <ul>
          <li>We collect account and usage data to deliver and improve the service.</li>
          <li>We use your inputs to generate name suggestions and domain checks.</li>
          <li>We work with third-party AI and domain-check providers under strict controls.</li>
          <li>You can request access, correction, or deletion of your personal data.</li>
        </ul>
      </div>

      <h2>1. Data Collection</h2>
      <p>
        We collect information you provide directly and data generated through platform usage.
      </p>
      <ul>
        <li>Account data: name, email address, authentication details.</li>
        <li>Input data: business descriptions, selected naming preferences, and domain search queries.</li>
        <li>Technical data: IP address, browser type, device details, and basic analytics events.</li>
      </ul>

      <h2>2. How We Use Your Data</h2>
      <ul>
        <li>Provide <Link href="/tool">AI-generated naming suggestions</Link> tailored to your context.</li>
        <li>Run and display <Link href="/domain-checker">domain availability checks</Link>.</li>
        <li>Improve product quality, reliability, and user experience.</li>
        <li>Communicate important updates, support responses, and security notices.</li>
      </ul>

      <h2>3. Third-Party Tools</h2>
      <p>
        To operate core features, we may use vetted service providers for AI generation and domain status retrieval.
      </p>
      <ul>
        <li>AI generation infrastructure may process prompt content to return naming suggestions.</li>
        <li>Domain checking services process selected names and extensions to return availability status.</li>
        <li>Authentication and hosting providers process limited data required for secure account access.</li>
      </ul>

      <h2>4. User Rights</h2>
      <p>
        Depending on your jurisdiction, you may have rights regarding your personal data.
      </p>
      <ul>
        <li>Access a copy of your personal data.</li>
        <li>Request correction of inaccurate information.</li>
        <li>Request deletion of your account and associated data.</li>
        <li>Withdraw consent where processing is based on consent.</li>
      </ul>

      <h2>5. Data Retention</h2>
      <p>
        We retain data only as long as needed for service operation, security, legal obligations, and resolving disputes.
      </p>

      <h2>6. Security Measures</h2>
      <p>
        We use technical and organisational measures such as access controls, encryption in transit, and monitoring. No system can guarantee absolute security, but we work to protect the information you share with us.
      </p>

      <h2>7. Children</h2>
      <p>
        CheckMyDomain is not intended for users under 16 years of age. We do not knowingly collect data from children.
      </p>

      <h2>8. Contact</h2>
      <p>
        For privacy questions or requests, contact us at privacy@checkmydomain.com.
      </p>
    </PageShell>
  );
}
