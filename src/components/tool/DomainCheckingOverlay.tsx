"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ── Rotating tips / facts ── */
const TIPS = [
  "Querying global WHOIS databases...",
  "Did you know? The first domain, symbolics.com, was registered in 1985.",
  "Checking availability across multiple extensions...",
  "Pro Tip: Short, memorable names are easier for customers to recall.",
  "Almost there! Fetching the latest registration data...",
  "Fun fact: There are over 1,500 top-level domain extensions available today.",
  "Pro Tip: A .com domain still carries the most brand trust worldwide.",
  "Scanning registrar records in real-time...",
  "Pro Tip: Avoid hyphens — they make domains harder to share verbally.",
  "Fun fact: The most expensive domain ever sold was cars.com for $872 million.",
];

const TIP_INTERVAL_MS = 3500;

/* ── Dot count for the orbiting ring ── */
const ORBIT_DOTS = 12;

export default function DomainCheckingOverlay({ visible }: { visible: boolean }) {
  const [tipIdx, setTipIdx] = useState(0);

  /* Rotate tips */
  useEffect(() => {
    if (!visible) return;
    setTipIdx(0);
    const id = setInterval(() => setTipIdx((i) => (i + 1) % TIPS.length), TIP_INTERVAL_MS);
    return () => clearInterval(id);
  }, [visible]);

  /* Lock body scroll */
  useEffect(() => {
    if (visible) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="domain-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/80 backdrop-blur-md"
        >
          {/* ───── Central animation container ───── */}
          <div className="relative flex items-center justify-center w-40 h-40 mb-10">
            {/* Outer orbiting dots ring */}
            <div className="absolute inset-0 animate-[spin_6s_linear_infinite]">
              {Array.from({ length: ORBIT_DOTS }).map((_, i) => {
                const angle = (360 / ORBIT_DOTS) * i;
                return (
                  <span
                    key={i}
                    className="absolute left-1/2 top-1/2 block h-1.5 w-1.5 rounded-full bg-lime-400"
                    style={{
                      transform: `rotate(${angle}deg) translateY(-70px) rotate(-${angle}deg)`,
                      opacity: 0.25 + (i / ORBIT_DOTS) * 0.75,
                    }}
                  />
                );
              })}
            </div>

            {/* Middle pulsing ring */}
            <motion.div
              className="absolute rounded-full border-2 border-lime-500/40"
              style={{ width: 100, height: 100 }}
              animate={{ scale: [1, 1.25, 1], opacity: [0.5, 0.15, 0.5] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Inner pulsing ring (offset) */}
            <motion.div
              className="absolute rounded-full border-2 border-lime-500/25"
              style={{ width: 70, height: 70 }}
              animate={{ scale: [1, 1.35, 1], opacity: [0.35, 0.1, 0.35] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
            />

            {/* Center glowing orb */}
            <motion.div
              className="relative z-10 h-14 w-14 rounded-full bg-lime-500"
              style={{ boxShadow: "0 0 40px rgba(204,255,0,.55), 0 0 80px rgba(204,255,0,.2)" }}
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* Globe icon inside orb */}
              <svg
                className="absolute inset-0 m-auto h-7 w-7 text-[#08090b]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                <path d="M2 12h20" />
              </svg>
            </motion.div>
          </div>

          {/* ───── Status text ───── */}
          <motion.p
            className="text-lg font-semibold text-white mb-2 tracking-tight"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            Checking Domain Availability
          </motion.p>

          {/* ───── Rotating tips ───── */}
          <div className="h-10 flex items-center justify-center max-w-md px-4">
            <AnimatePresence mode="wait">
              <motion.p
                key={tipIdx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="text-sm text-neutral-400 text-center leading-relaxed"
              >
                {TIPS[tipIdx]}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* ───── Subtle progress bar ───── */}
          <div className="mt-8 w-56 h-1 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-lime-500/60"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 35, ease: "linear" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
