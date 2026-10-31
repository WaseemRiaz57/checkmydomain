"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

type NavLink = {
  label: string;
  href: string;
};

export default function MobileNav({ links }: { links: NavLink[] }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        className="flex h-11 w-11 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        type="button"
      >
        {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {open && (
        <div
          id="mobile-navigation"
          className="absolute left-0 right-0 top-16 border-b border-white/10 bg-dark-bg px-4 pb-6 pt-2 shadow-2xl sm:px-6"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              className="block border-b border-white/5 py-4 font-display text-xl font-semibold text-white transition-colors hover:text-lime"
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/tool"
            onClick={() => setOpen(false)}
            className="mt-5 block rounded-xl bg-lime py-3.5 text-center text-base font-bold text-dark-bg"
          >
            Generate business names
          </Link>
        </div>
      )}
    </div>
  );
}
