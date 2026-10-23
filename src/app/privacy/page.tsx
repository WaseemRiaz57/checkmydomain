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
    <section className="min-h-screen bg-[#121212] text-white px-4">
      <div className="max-w-4xl mx-auto py-12 md:py-16">
        <h1 className="text-3xl md:text-5xl font-bold mb-6">Privacy Policy</h1>
        <p className="text-neutral-300 leading-relaxed mb-6">
          Your privacy matters to us. This policy explains what data we collect, why we collect it, and how you can control your information when using CheckMyDomain.
        </p>

        <div className="rounded-xl border border-neutral-800 bg-neutral-900 p-5 mb-10">
          <h2 className="text-xl font-semibold text-lime-500 mb-3">AEO Summary</h2>
          <ul className="list-disc pl-6 text-neutral-300 space-y-1.5">
            <li>We collect account and usage data to deliver and improve the service.</li>
            <li>We use your inputs to generate name suggestions and domain checks.</li>
            <li>We work with third-party AI and domain-check providers under strict controls.</li>
            <li>You can request access, correction, or deletion of your personal data.</li>
          </ul>
        </div>

        <h2 className="text-2xl font-semibold text-lime-500 mb-3">1. Data Collection</h2>
        <p className="text-neutral-300 leading-relaxed mb-3">
          We collect information you provide directly and data generated through platform usage.
        </p>
        <ul className="list-disc pl-6 text-neutral-300 space-y-1.5 mb-8">
          <li>Account data: name, email address, authentication details.</li>
          <li>Input data: business descriptions, selected naming preferences, and domain search queries.</li>
          <li>Technical data: IP address, browser type, device details, and basic analytics events.</li>
        </ul>

        <h2 className="text-2xl font-semibold text-lime-500 mb-3">2. How We Use Your Data</h2>
        <ul className="list-disc pl-6 text-neutral-300 space-y-1.5 mb-8">
          <li>Provide AI-generated naming suggestions tailored to your context.</li>
          <li>Run and display domain availability checks.</li>
          <li>Improve product quality, reliability, and user experience.</li>
          <li>Communicate important updates, support responses, and security notices.</li>
        </ul>

        <h2 className="text-2xl font-semibold text-lime-500 mb-3">3. Third-Party Tools</h2>
        <p className="text-neutral-300 leading-relaxed mb-3">
          To operate core features, we may use vetted service providers for AI generation and domain status retrieval.
        </p>
        <ul className="list-disc pl-6 text-neutral-300 space-y-1.5 mb-8">
          <li>AI generation infrastructure may process prompt content to return naming suggestions.</li>
          <li>Domain checking services process selected names and extensions to return availability status.</li>
          <li>Authentication and hosting providers process limited data required for secure account access.</li>
        </ul>

        <h2 className="text-2xl font-semibold text-lime-500 mb-3">4. User Rights</h2>
        <p className="text-neutral-300 leading-relaxed mb-3">
          Depending on your jurisdiction, you may have rights regarding your personal data.
        </p>
        <ul className="list-disc pl-6 text-neutral-300 space-y-1.5 mb-8">
          <li>Request a copy of your personal data.</li>
          <li>Request correction of inaccurate information.</li>
          <li>Request deletion of your account and related data, subject to legal requirements.</li>
          <li>Object to or restrict certain processing activities.</li>
        </ul>

        <h2 className="text-2xl font-semibold text-lime-500 mb-3">Contact</h2>
        <p className="text-neutral-300 leading-relaxed">
          For privacy requests, contact us at <span className="text-lime-500">privacy@checkmydomain.com</span>.
        </p>
      </div>
    </section>
  );
}
