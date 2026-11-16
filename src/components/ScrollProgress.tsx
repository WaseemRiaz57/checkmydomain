"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Ease = "linear" | "out" | "inOut";

/** A slice of the element's scroll progress, exposed as its own CSS variable. */
export type Segment = { name: string; from: number; to: number; ease?: Ease };

type Props = {
  /** "pin": 0 to 1 while a tall element scrolls past a sticky child.
   *  "pass": 0 to 1 while the element travels up through the viewport. */
  mode?: "pin" | "pass";
  segments?: Segment[];
  /** Ascending thresholds. `data-step` is how many of them progress has passed. */
  steps?: number[];
  id?: string;
  className?: string;
  labelledBy?: string;
  children: ReactNode;
};

const EASE: Record<Ease, (t: number) => number> = {
  linear: (t) => t,
  out: (t) => 1 - (1 - t) ** 3,
  inOut: (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2),
};

const clamp01 = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n);

/**
 * Writes scroll progress onto a section as CSS variables (`--p` plus one per
 * segment) and a `data-step` attribute. All motion is then plain CSS, so the
 * markup renders complete on the server and nothing here blocks first paint.
 *
 * `data-live` is set only once this runs. Without it (no JavaScript, or
 * reduced motion) the section keeps its static layout.
 */
export default function ScrollProgress({
  mode = "pin",
  segments = [],
  steps = [],
  id,
  className,
  labelledBy,
  children,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    el.dataset.live = "";

    let top = 0;
    let height = 1;
    let vh = window.innerHeight;
    let target = 0;
    let current = -1;
    let frame = 0;
    let step = -1;
    let near = true;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      top = rect.top + window.scrollY;
      height = rect.height;
      vh = window.innerHeight;
    };

    const read = () => {
      target =
        mode === "pin"
          ? clamp01((window.scrollY - top) / Math.max(1, height - vh))
          : clamp01((window.scrollY + vh * 0.72 - top) / Math.max(1, height));
    };

    const apply = (p: number) => {
      el.style.setProperty("--p", p.toFixed(4));
      for (const s of segments) {
        const t = clamp01((p - s.from) / (s.to - s.from));
        el.style.setProperty(`--${s.name}`, EASE[s.ease ?? "linear"](t).toFixed(4));
      }
      let n = 0;
      while (n < steps.length && p >= steps[n]) n += 1;
      if (n !== step) {
        step = n;
        el.dataset.step = String(n);
      }
    };

    const tick = () => {
      frame = 0;
      // Ease toward the scroll position so wheel steps read as one camera move.
      current = current < 0 ? target : current + (target - current) * 0.14;
      if (Math.abs(target - current) < 0.0004) current = target;
      apply(current);
      if (current !== target) frame = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      if (!near) return;
      read();
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onResize = () => {
      measure();
      read();
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        // Settle once more on the way out, so a jump link never leaves it mid-move.
        near = entry.isIntersecting;
        onResize();
      },
      { rootMargin: "50% 0px" },
    );
    io.observe(el);

    const ro = new ResizeObserver(onResize);
    ro.observe(el);

    measure();
    read();
    tick();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(frame);
      delete el.dataset.live;
    };
    // Config is static per section; props are read once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section ref={ref} id={id} className={className} aria-labelledby={labelledBy}>
      {children}
    </section>
  );
}
