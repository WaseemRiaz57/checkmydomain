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
    <section className="min-h-screen bg-[#121212] text-white px-4">
      <div className="max-w-4xl mx-auto py-12 md:py-16">
        <h1 className="text-3xl md:text-5xl font-bold mb-6">Cookie Policy</h1>
        <p className="text-neutral-300 leading-relaxed mb-8">
          This Cookie Policy explains what cookies are, how we use them, and the choices you have when visiting CheckMyDomain.
        </p>

        <h2 className="text-2xl font-semibold text-lime-500 mb-3">What Are Cookies?</h2>
        <p className="text-neutral-300 leading-relaxed mb-6">
          Cookies are small text files stored on your browser to help websites remember your preferences, maintain sessions, and improve performance.
        </p>

        <h2 className="text-2xl font-semibold text-lime-500 mb-3">How We Use Cookies</h2>
        <ul className="list-disc pl-6 text-neutral-300 space-y-1.5 mb-6">
          <li>Essential cookies for authentication and session continuity.</li>
          <li>Performance cookies for understanding product usage trends.</li>
          <li>Preference cookies to remember UI and workflow settings.</li>
        </ul>

        <h2 className="text-2xl font-semibold text-lime-500 mb-3">Managing Cookies</h2>
        <p className="text-neutral-300 leading-relaxed">
          You can manage or delete cookies from your browser settings. Disabling essential cookies may impact core product functionality.
        </p>
      </div>
    </section>
  );
}
