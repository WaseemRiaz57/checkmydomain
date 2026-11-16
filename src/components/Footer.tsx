import { Zap } from "lucide-react";
import Link from "next/link";

const footerLinks = {
  Studio: [
    { label: "Services", href: "/#services" },
    { label: "Process", href: "/#process" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  "Free tools": [
    { label: "AI Name Generator", href: "/tool" },
    { label: "Domain Checker", href: "/domain-checker" },
    { label: "FAQ", href: "/faq" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Cookie Policy", href: "/cookie-policy" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-rule bg-paper pt-16 pb-10 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-12">
          {/* Logo & description */}
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Zap className="h-5 w-5 text-lime" />
              <span className="font-bold text-ink">CheckMyDomain</span>
            </Link>
            <p className="text-sm text-muted leading-relaxed max-w-xs">
              A web studio for local businesses: websites, local SEO and
              care after launch. Plus free tools for naming a business and
              checking its domain.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="lg:col-span-2">
              <p className="text-sm font-semibold text-ink mb-4">
                {category}
              </p>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="whitespace-nowrap text-sm text-muted hover:text-lime transition-colors"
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
        <div className="border-t border-rule pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} CheckMyDomain. All rights
            reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-xs text-muted">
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
