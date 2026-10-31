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
        className="text-white"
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
          className="absolute left-0 right-0 top-16 border-t border-white/5 bg-dark-bg/95 backdrop-blur-md px-4 sm:px-6 pb-6 pt-4 space-y-4"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              className="block text-sm font-medium text-slate-400 hover:text-[#84CC16] transition-colors"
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
