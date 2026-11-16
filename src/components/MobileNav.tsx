"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

type NavLink = {
  label: string;
  href: string;
};

export default function MobileNav({
  links,
  action,
}: {
  links: NavLink[];
  action: NavLink;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <div className="lg:hidden">
      <button
        className="flex h-11 w-11 items-center justify-center rounded-control text-ink transition-colors hover:bg-ink/10"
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
          className="absolute left-0 right-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-rule bg-paper px-4 pb-8 pt-2 sm:px-6"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              className="block border-b border-rule py-4 text-3xl font-extrabold leading-none text-ink transition-colors [font-stretch:68%] hover:text-lime"
              href={link.href}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={action.href}
            className="btn btn-primary mt-6 w-full"
            onClick={() => setMobileOpen(false)}
          >
            {action.label}
          </Link>
        </div>
      )}
    </div>
  );
}
