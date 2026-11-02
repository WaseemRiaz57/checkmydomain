"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

type NavLink = {
  label: string;
  href: string;
};

export default function MobileNav({ links }: { links: NavLink[] }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        className="flex h-11 w-11 items-center justify-center rounded-card text-ink transition-colors hover:bg-ink/10"
        onClick={() => setMobileOpen((open) => !open)}
        aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={mobileOpen}
        aria-controls="mobile-navigation"
        type="button"
      >
        {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="absolute left-0 right-0 top-16 border-b border-rule bg-paper px-4 pb-6 pt-2 sm:px-6"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              className="block border-b border-rule py-4 text-lg font-semibold text-ink transition-colors hover:text-lime"
              href={link.href}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
