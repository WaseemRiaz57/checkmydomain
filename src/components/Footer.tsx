import { Zap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="pt-20 pb-12 px-6 border-t border-lime/10">
      <div className="max-w-7xl mx-auto py-12 flex flex-col md:flex-row justify-between items-center gap-8">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Zap className="h-6 w-6 text-lime" />
          <span className="font-bold text-white">CheckMyDomain</span>
        </div>

        {/* Links */}
        <div className="flex gap-8 text-xs font-medium text-slate-500">
          <a className="hover:text-white transition-colors" href="#home">
            Home
          </a>
          <a className="hover:text-white transition-colors" href="#features">
            Features
          </a>
          <a className="hover:text-white transition-colors" href="#steps">
            How It Works
          </a>
          <a className="hover:text-white transition-colors" href="#testimonials">
            Testimonials
          </a>
        </div>

        {/* Copyright */}
        <p className="text-[10px] text-slate-600 uppercase tracking-widest font-bold">
          &copy; 2024 ALL RIGHTS RESERVED
        </p>
      </div>
    </footer>
  );
}
