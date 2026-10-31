import { Zap } from "lucide-react";
import Link from "next/link";
import MobileNav from "@/components/MobileNav";

const HOSTINGER_OFFER_URL =
  "https://www.hostinger.com/pk?REFERRALCODE=checkmydomain";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Domain Checker", href: "/domain-checker" },
  { label: "FAQ", href: "/#faq" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50">
      <a
        href={HOSTINGER_OFFER_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="block bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-2.5 text-center text-sm font-semibold leading-snug text-white shadow-lg shadow-purple-950/20 transition-opacity hover:opacity-95 sm:text-base"
      >
        <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
          <span>🚀 Launch your project today! Get 20% OFF Web Hosting + a FREE Domain.</span>
          <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white ring-1 ring-white/20">
            Claim Offer
          </span>
        </span>
      </a>

      <nav
        aria-label="Primary navigation"
        className="relative border-b border-white/5 bg-dark-bg/80 backdrop-blur-md"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2" aria-label="CheckMyDomain home">
            <Zap className="h-6 w-6 text-lime" />
            <span className="text-lg font-bold tracking-tight text-white">
              CheckMyDomain
            </span>
          </Link>

          {/* Center nav links (desktop) */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                className="text-sm font-medium text-slate-400 hover:text-[#84CC16] transition-colors"
                href={link.href}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <MobileNav links={navLinks} />
        </div>
      </nav>
    </header>
  );
}
