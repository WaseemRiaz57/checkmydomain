"use client";

import { usePathname } from "next/navigation";

const HOSTINGER_OFFER_URL =
  "https://www.hostinger.com/pk?REFERRALCODE=checkmydomain";

/** Hosting offer for people using the tools. Kept off the homepage, where the opening scene pins under the nav. */
export default function OfferBar() {
  if (usePathname() === "/") return null;

  return (
    <a
      href={HOSTINGER_OFFER_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="block border-b border-rule bg-paper-3 px-4 py-2 text-center text-sm leading-snug text-ink-2 transition-colors hover:text-ink"
    >
      <span className="hidden sm:inline">Launch your project today! </span>Get 20% off web hosting<span className="hidden sm:inline"> and a free domain</span>.{" "}
      <span className="whitespace-nowrap font-semibold text-lime underline underline-offset-4">Claim offer</span>
    </a>
  );
}
