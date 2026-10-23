import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact CheckMyDomain | Support & Partnerships",
  description:
    "Contact the CheckMyDomain team for support, feedback or partnership questions about the free AI business name generator and domain checker.",
  path: "/contact",
});

export const dynamic = "force-static";

export default function ContactPage() {
  return (
    <section className="min-h-screen bg-[#121212] text-white px-4">
      <div className="max-w-4xl mx-auto py-12 md:py-16">
        <h1 className="text-3xl md:text-5xl font-bold mb-6">Contact Us</h1>
        <p className="text-neutral-300 text-lg leading-relaxed mb-10">
          Need help with domain checks, account issues, or partnership opportunities? Our team is here to help.
        </p>

        <div className="grid md:grid-cols-5 gap-6">
          <div className="md:col-span-3 rounded-2xl border border-neutral-800 bg-neutral-900 p-6">
            <h2 className="text-2xl font-semibold mb-4">Send a Message</h2>
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm text-neutral-300 mb-1.5">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Your full name"
                  className="w-full rounded-lg border border-neutral-700 bg-[#121212] px-4 py-3 text-white placeholder:text-neutral-400 focus:outline-none focus:ring-1 focus:ring-lime-500 focus:border-transparent"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm text-neutral-300 mb-1.5">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@company.com"
                  className="w-full rounded-lg border border-neutral-700 bg-[#121212] px-4 py-3 text-white placeholder:text-neutral-400 focus:outline-none focus:ring-1 focus:ring-lime-500 focus:border-transparent"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm text-neutral-300 mb-1.5">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={6}
                  placeholder="How can we help you today?"
                  className="w-full rounded-lg border border-neutral-700 bg-[#121212] px-4 py-3 text-white placeholder:text-neutral-400 focus:outline-none focus:ring-1 focus:ring-lime-500 focus:border-transparent resize-none"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-lg bg-lime-500 px-6 py-3 text-black font-semibold hover:bg-lime-400 transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>

          <aside className="md:col-span-2 rounded-2xl border border-neutral-800 bg-neutral-900 p-6 h-fit">
            <h2 className="text-2xl font-semibold mb-4">Contact Details</h2>
            <ul className="space-y-4 text-neutral-300 text-sm leading-relaxed">
              <li>
                <span className="text-white font-medium">Support:</span> support@checkmydomain.com
              </li>
              <li>
                <span className="text-white font-medium">Partnerships:</span> partnerships@checkmydomain.com
              </li>
              <li>
                <span className="text-white font-medium">Response Time:</span> Usually within 1 business day.
              </li>
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
