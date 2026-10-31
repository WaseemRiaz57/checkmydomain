import Link from "next/link";

const footerLinks = {
  Product: [
    { label: "AI Name Generator", href: "/tool" },
    { label: "Domain Checker", href: "/domain-checker" },
    { label: "FAQ", href: "/#faq" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Cookie Policy", href: "/cookie-policy" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-white/5 pt-16 pb-10 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          {/* Logo & description */}
          <div className="md:col-span-4">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <span aria-hidden="true" className="flex h-6 w-6 items-center justify-center rounded-md bg-lime font-display text-xs font-extrabold text-dark-bg">.m</span>
              <span className="font-display font-bold text-white">CheckMyDomain</span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              AI-powered domain discovery for founders, creators, and
              businesses. Find your perfect domain in seconds.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="md:col-span-2">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">
                {category}
              </p>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 hover:text-lime transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-400">
            &copy; {new Date().getFullYear()} CheckMyDomain. All rights
            reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-xs text-slate-400">
            <Link href="/privacy" className="hover:text-lime transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-lime transition-colors">
              Terms
            </Link>
            <Link href="/cookie-policy" className="hover:text-lime transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
