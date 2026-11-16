"use client";

import { useEffect, useRef, useState } from "react";

const TLDS = [".com", ".ai", ".io", ".co"] as const;

// Illustrative example only — not a live lookup.
const ROWS: { name: string; free: boolean[] }[] = [
  { name: "kilnwise", free: [false, true, true, false] },
  { name: "claybound", free: [true, true, false, true] },
  { name: "spinwheel", free: [false, false, false, false] },
  { name: "glazeful", free: [false, true, false, true] },
];

const TOTAL = ROWS.length * TLDS.length;
const OPEN = ROWS.flatMap((r) => r.free).filter(Boolean).length;

export default function NameBoard() {
  const [resolved, setResolved] = useState(0);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setResolved(TOTAL);
      return;
    }
    // Resolve the board when it scrolls into view, so the moment is seen.
    let id: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        let n = 0;
        id = setInterval(() => {
          n += 1;
          setResolved(n);
          if (n >= TOTAL) clearInterval(id);
        }, 85);
      },
      { threshold: 0.4 },
    );
    if (ref.current) io.observe(ref.current);
    return () => {
      io.disconnect();
      clearInterval(id);
    };
  }, []);

  const done = resolved >= TOTAL;

  return (
    <figure ref={ref} className="w-full">
      <div className="overflow-hidden rounded-card border border-rule bg-paper-2">
        <div className="flex items-baseline justify-between gap-4 border-b border-rule px-4 py-3 sm:px-5">
          <p className="text-sm text-ink-2">
            Idea: <span className="text-ink">online pottery classes</span>
          </p>
          <p className="text-xs tabular-nums text-muted" aria-live="polite">
            {done ? `${OPEN} of ${TOTAL} open` : `Checking ${resolved}/${TOTAL}`}
          </p>
        </div>

        <table className="w-full border-collapse text-left">
          <caption className="sr-only">
            Example domain availability for four name ideas across four extensions
          </caption>
          <tbody>
            {ROWS.map((row, r) => (
              <tr
                key={row.name}
                className="group border-b border-rule last:border-0 transition-colors hover:bg-paper-3"
              >
                <th
                  scope="row"
                  className="py-4 pl-3 pr-2 address text-base font-medium text-ink sm:py-5 sm:pl-5 sm:text-xl"
                >
                  {row.name}
                </th>
                {row.free.map((free, c) => {
                  const idx = r * TLDS.length + c;
                  const ready = idx < resolved;
                  return (
                    <td key={TLDS[c]} className="py-4 pr-2 last:pr-4 sm:py-5 sm:last:pr-5">
                      <div className="mb-1 text-xs leading-none text-muted">
                        {TLDS[c]}
                      </div>
                      {!ready ? (
                        <span className="inline-block h-6 w-9 sm:w-11 animate-pulse rounded-md bg-ink/5" />
                      ) : free ? (
                        <span className="inline-flex h-6 items-center rounded-md bg-lime px-1.5 sm:px-2 text-xs font-bold text-lime-ink transition-transform group-hover:-translate-y-0.5">
                          <span className="sr-only">{row.name}{TLDS[c]} is </span>Free
                        </span>
                      ) : (
                        <span className="inline-flex h-6 items-center px-0.5 text-xs text-muted line-through decoration-rule">
                          <span className="sr-only">{row.name}{TLDS[c]} is </span>Taken
                        </span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="mt-3 text-xs text-muted">
        Example results. Your search checks live registry data.
      </figcaption>
    </figure>
  );
}
