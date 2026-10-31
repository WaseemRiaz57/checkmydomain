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
        rel="noopener noreferrer sponsored"
        className="block border-b border-lime/20 bg-[#14160a] px-4 py-2 text-center text-xs text-slate-200 transition-colors hover:bg-[#1b1e0c] sm:text-sm"
      >
        <span className="font-semibold text-lime">Hosting offer:</span>{" "}
        20% off web hosting plus a free domain with Hostinger.{" "}
        <span className="underline underline-offset-4">Claim it</span>
      </a>

      <nav
        aria-label="Primary navigation"
        className="relative border-b border-white/10 bg-dark-bg/90 backdrop-blur-md"
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="flex items-center gap-2.5"
            aria-label="CheckMyDomain home"
          >
            <span
              aria-hidden="true"
              className="flex h-7 w-7 items-center justify-center rounded-md bg-lime font-display text-sm font-extrabold text-dark-bg"
            >
              .m
            </span>
            <span className="font-display text-lg font-bold tracking-tight text-white">
              CheckMyDomain
            </span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                className="text-sm font-medium text-slate-300 transition-colors hover:text-lime"
                href={link.href}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/tool"
              className="rounded-lg bg-lime px-4 py-2 text-sm font-bold text-dark-bg transition-transform duration-200 hover:-translate-y-0.5"
            >
              Name generator
            </Link>
          </div>

          <MobileNav links={navLinks} />
        </div>
      </nav>
    </header>
  );
}
