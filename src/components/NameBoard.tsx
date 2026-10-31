"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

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
  const reduce = useReducedMotion();
  const [resolved, setResolved] = useState(0);

  useEffect(() => {
    if (reduce) {
      setResolved(TOTAL);
      return;
    }
    let n = 0;
    const start = setTimeout(() => {
      const id = setInterval(() => {
        n += 1;
        setResolved(n);
        if (n >= TOTAL) clearInterval(id);
      }, 85);
    }, 700);
    return () => clearTimeout(start);
  }, [reduce]);

  const done = resolved >= TOTAL;

  return (
    <figure className="w-full">
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0f100d]">
        <div className="flex items-baseline justify-between gap-4 border-b border-white/10 px-4 py-3 sm:px-5">
          <p className="text-sm text-slate-300">
            Idea: <span className="text-white">online pottery classes</span>
          </p>
          <p className="text-xs tabular-nums text-slate-400" aria-live="polite">
            {done ? `${OPEN} of ${TOTAL} open` : `Checking ${resolved}/${TOTAL}`}
          </p>
        </div>

        <table className="w-full border-collapse text-left">
          <caption className="sr-only">
            Example domain availability for four name ideas across four extensions
          </caption>
          <thead className="sr-only">
            <tr>
              <th scope="col">Name</th>
              {TLDS.map((t) => (
                <th key={t} scope="col">
                  {t}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row, r) => (
              <tr
                key={row.name}
                className="group border-b border-white/5 last:border-0 transition-colors hover:bg-white/[0.03]"
              >
                <th
                  scope="row"
                  className="py-4 pl-4 pr-2 font-display text-lg font-semibold tracking-tight text-white sm:py-5 sm:pl-5 sm:text-2xl"
                >
                  {row.name}
                </th>
                {row.free.map((free, c) => {
                  const idx = r * TLDS.length + c;
                  const ready = idx < resolved;
                  return (
                    <td key={TLDS[c]} className="py-4 pr-2 last:pr-4 sm:py-5 sm:last:pr-5">
                      <div className="mb-1 text-[11px] leading-none text-slate-500">
                        {TLDS[c]}
                      </div>
                      {!ready ? (
                        <span className="inline-block h-6 w-11 animate-pulse rounded-md bg-white/5" />
                      ) : free ? (
                        <span className="inline-flex h-6 items-center rounded-md bg-lime px-2 text-xs font-bold text-dark-bg transition-transform group-hover:-translate-y-0.5">
                          Free
                        </span>
                      ) : (
                        <span className="inline-flex h-6 items-center px-0.5 text-xs text-slate-500 line-through decoration-slate-600">
                          Taken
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
      <figcaption className="mt-3 text-xs text-slate-500">
        Example results. Your search checks live registry data.
      </figcaption>
    </figure>
  );
}
