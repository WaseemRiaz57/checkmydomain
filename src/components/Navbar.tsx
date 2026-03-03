"use client";

import { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { Zap, ArrowUpRight, Menu, X, LogOut, User } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#steps" },
  { label: "Testimonials", href: "#testimonials" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { data: session, status } = useSession();

  return (
    <nav className="sticky top-0 z-50 border-b border-lime/10 bg-dark-bg/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2">
          <Zap className="h-7 w-7 text-lime" />
          <span className="text-xl font-bold tracking-tight text-white">
            CheckMyDomain
          </span>
        </a>

        {/* Desktop nav */}
        <div className="flex items-center gap-8">
          <div className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
                href={link.href}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            {status === "loading" ? (
              <div className="h-9 w-20 rounded-lg bg-white/5 animate-pulse" />
            ) : session ? (
              <>
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  {session.user?.image ? (
                    <Image
                      src={session.user.image}
                      alt=""
                      width={28}
                      height={28}
                      className="h-7 w-7 rounded-full border border-white/10"
                    />
                  ) : (
                    <div className="h-7 w-7 rounded-full bg-lime/20 flex items-center justify-center">
                      <User className="h-3.5 w-3.5 text-lime" />
                    </div>
                  )}
                  <span className="max-w-[120px] truncate">{session.user?.name}</span>
                </div>
                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="text-sm font-medium text-white px-4 py-2 border border-white/10 rounded-lg hover:bg-white/5 transition-all flex items-center gap-1.5"
                >
                  <LogOut className="h-3.5 w-3.5" /> Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  className="text-sm font-medium text-white px-4 py-2 border border-white/10 rounded-lg hover:bg-white/5 transition-all"
                  href="/signup"
                >
                  Sign Up
                </Link>
                <Link
                  href="/signin"
                  className="btn-lime !py-2 !px-4 !text-sm flex items-center gap-1"
                >
                  Sign In <ArrowUpRight className="h-4 w-4" />
                </Link>
              </>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/5 bg-dark-bg/95 backdrop-blur-md px-6 pb-6 pt-4 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              className="block text-sm font-medium text-slate-400 hover:text-white transition-colors"
              href={link.href}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="flex gap-3 pt-2">
            {session ? (
              <>
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  {session.user?.image ? (
                    <Image
                      src={session.user.image}
                      alt=""
                      width={28}
                      height={28}
                      className="h-7 w-7 rounded-full border border-white/10"
                    />
                  ) : (
                    <div className="h-7 w-7 rounded-full bg-lime/20 flex items-center justify-center">
                      <User className="h-3.5 w-3.5 text-lime" />
                    </div>
                  )}
                  <span className="truncate">{session.user?.name}</span>
                </div>
                <button
                  onClick={() => { signOut({ callbackUrl: "/" }); setMobileOpen(false); }}
                  className="text-sm font-medium text-white px-4 py-2 border border-white/10 rounded-lg hover:bg-white/5 transition-all flex items-center gap-1.5"
                >
                  <LogOut className="h-3.5 w-3.5" /> Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  className="text-sm font-medium text-white px-4 py-2 border border-white/10 rounded-lg hover:bg-white/5 transition-all"
                  href="/signup"
                  onClick={() => setMobileOpen(false)}
                >
                  Sign Up
                </Link>
                <Link
                  href="/signin"
                  className="btn-lime !py-2 !px-4 !text-sm flex items-center gap-1"
                  onClick={() => setMobileOpen(false)}
                >
                  Sign In <ArrowUpRight className="h-4 w-4" />
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
