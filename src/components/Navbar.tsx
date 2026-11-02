import { Zap } from "lucide-react";
import Link from "next/link";
import MobileNav from "@/components/MobileNav";

const HOSTINGER_OFFER_URL =
  "https://www.hostinger.com/pk?REFERRALCODE=checkmydomain";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Name Generator", href: "/tool" },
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
        className="block border-b border-rule bg-paper-3 px-4 py-2 text-center text-sm leading-snug text-ink-2 transition-colors hover:text-ink"
      >
        <span className="hidden sm:inline">Launch your project today! </span>Get 20% off web hosting<span className="hidden sm:inline"> and a free domain</span>.{" "}
        <span className="whitespace-nowrap font-semibold text-lime underline underline-offset-4">Claim offer</span>
      </a>

      <nav
        aria-label="Primary navigation"
        className="relative border-b border-rule bg-paper/95"
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2" aria-label="CheckMyDomain home">
            <Zap className="h-6 w-6 text-lime" />
            <span className="text-lg font-bold tracking-tight text-ink">
              CheckMyDomain
            </span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                className="whitespace-nowrap text-sm font-medium text-ink-2 transition-colors hover:text-lime"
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
