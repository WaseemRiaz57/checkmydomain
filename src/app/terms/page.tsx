import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Terms of Service | CheckMyDomain",
  description:
    "Review the Terms of Service for using CheckMyDomain, including acceptable use, account responsibilities, and liability limitations.",
  path: "/terms",
});

export const dynamic = "force-static";

export default function TermsPage() {
  return (
    <section className="min-h-screen bg-[#121212] text-white px-4">
      <div className="max-w-4xl mx-auto py-12 md:py-16">
        <h1 className="text-3xl md:text-5xl font-bold mb-6">Terms of Service</h1>
        <p className="text-neutral-300 leading-relaxed mb-10">
          These Terms govern your use of CheckMyDomain. By accessing or using the platform, you agree to these terms.
        </p>

        <ol className="list-decimal pl-6 text-neutral-300 space-y-8">
          <li>
            <h2 className="text-2xl font-semibold text-lime-500 mb-2">Acceptance of Terms</h2>
            <p>
              You must be legally capable of entering into this agreement. If you use the service on behalf of an organization, you confirm you have authority to bind that organization.
            </p>
          </li>

          <li>
            <h2 className="text-2xl font-semibold text-lime-500 mb-2">Account Responsibilities</h2>
            <p className="mb-2">
              You are responsible for safeguarding your credentials and for all activity under your account.
            </p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>Provide accurate registration information.</li>
              <li>Maintain account security and confidentiality.</li>
              <li>Notify us promptly of unauthorized access.</li>
            </ul>
          </li>

          <li>
            <h2 className="text-2xl font-semibold text-lime-500 mb-2">Acceptable Use</h2>
            <p className="mb-2">You agree not to misuse the platform, including:</p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>Attempting unauthorized system access.</li>
              <li>Automating abusive scraping or attack traffic.</li>
              <li>Using the service for unlawful or fraudulent activities.</li>
            </ul>
          </li>

          <li>
            <h2 className="text-2xl font-semibold text-lime-500 mb-2">Intellectual Property</h2>
            <p>
              The platform interface, software, and branding are owned by CheckMyDomain and protected by applicable IP laws. You retain rights to your submitted business input content.
            </p>
          </li>

          <li>
            <h2 className="text-2xl font-semibold text-lime-500 mb-2">Service Availability</h2>
            <p>
              We aim for high availability but do not guarantee uninterrupted service. Features may change, improve, or be discontinued as the platform evolves.
            </p>
          </li>

          <li>
            <h2 className="text-2xl font-semibold text-lime-500 mb-2">Payment and Subscriptions</h2>
            <p>
              Paid plans, if offered, are billed under the pricing terms shown at purchase. Fees are non-refundable unless required by law.
            </p>
          </li>

          <li>
            <h2 className="text-2xl font-semibold text-lime-500 mb-2">Disclaimer and Limitation of Liability</h2>
            <p>
              The service is provided &quot;as is&quot;. To the maximum extent permitted by law, CheckMyDomain is not liable for indirect, incidental, or consequential damages arising from use of the platform.
            </p>
          </li>

          <li>
            <h2 className="text-2xl font-semibold text-lime-500 mb-2">Termination</h2>
            <p>
              We may suspend or terminate access for violations of these Terms or security risks. You may stop using the service at any time.
            </p>
          </li>

          <li>
            <h2 className="text-2xl font-semibold text-lime-500 mb-2">Contact</h2>
            <p>
              Questions about these Terms can be sent to <span className="text-lime-500">legal@checkmydomain.com</span>.
            </p>
          </li>
        </ol>
      </div>
    </section>
  );
}
