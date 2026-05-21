"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";

const LIME = "#CCFF00";
const DOMAIN_EXAMPLE = "yourbrand.com";

export default function HeroTypewriter() {
  const [typed, setTyped] = useState("");
  const [showAvailable, setShowAvailable] = useState(false);

  useEffect(() => {
    let index = 0;
    let typingInterval: ReturnType<typeof setInterval> | null = null;
    const timeoutIds: Array<ReturnType<typeof setTimeout>> = [];

    const runTypewriter = () => {
      setTyped("");
      setShowAvailable(false);
      index = 0;

      timeoutIds.push(
        setTimeout(() => {
          typingInterval = setInterval(() => {
            index += 1;
            setTyped(DOMAIN_EXAMPLE.slice(0, index));

            if (index >= DOMAIN_EXAMPLE.length) {
              if (typingInterval) clearInterval(typingInterval);
              typingInterval = null;

              timeoutIds.push(setTimeout(() => setShowAvailable(true), 220));
              timeoutIds.push(setTimeout(runTypewriter, 2300));
            }
          }, 75);
        }, 650)
      );
    };

    runTypewriter();

    return () => {
      if (typingInterval) clearInterval(typingInterval);
      timeoutIds.forEach((id) => clearTimeout(id));
    };
  }, []);

  return (
    <div className="tw-bar" aria-hidden="true">
      <Search size={13} style={{ color: LIME, flexShrink: 0 }} />
      <span>
        {typed}
        <span className="tw-cursor">|</span>
      </span>
      <span className="tw-avail" style={{ opacity: showAvailable ? 1 : 0 }}>
        AVAILABLE
      </span>
    </div>
  );
}
