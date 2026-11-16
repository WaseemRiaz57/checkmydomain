import { Zap } from "lucide-react";
import Link from "next/link";
import MobileNav from "@/components/MobileNav";
import OfferBar from "@/components/OfferBar";

const navLinks = [
  { label: "Services", href: "/#services" },
  { label: "Process", href: "/#process" },
  { label: "Name Generator", href: "/tool" },
  { label: "Domain Checker", href: "/domain-checker" },
  { label: "FAQ", href: "/faq" },
];

const action = { label: "Start a project", href: "/contact" };

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50">
      <OfferBar />

      <nav
        aria-label="Primary navigation"
        className="relative border-b border-rule bg-paper"
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2" aria-label="CheckMyDomain home">
            <Zap className="h-6 w-6 text-lime" />
            <span className="text-lg font-bold tracking-tight text-ink">
              CheckMyDomain
            </span>
          </Link>

          <div className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                className="nav-link whitespace-nowrap text-sm font-medium text-ink-2"
                href={link.href}
              >
                {link.label}
              </Link>
            ))}
            <Link href={action.href} className="btn btn-primary !min-h-10 !px-4 !text-sm">
              {action.label}
            </Link>
          </div>

          <MobileNav links={navLinks} action={action} />
        </div>
      </nav>
    </header>
  );
}
