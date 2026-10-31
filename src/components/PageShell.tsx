import type { ReactNode } from "react";

type Props = {
  title: string;
  intro?: ReactNode;
  children?: ReactNode;
  wide?: boolean;
};

export default function PageShell({ title, intro, children, wide }: Props) {
  return (
    <section className="px-4 py-16 sm:px-6 md:py-24">
      <div className={`mx-auto ${wide ? "max-w-5xl" : "max-w-3xl"}`}>
        <h1 className="text-balance text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-white sm:text-6xl">
          {title}
        </h1>
        {intro && (
          <p className="mt-6 max-w-prose text-lg leading-relaxed text-slate-300">
            {intro}
          </p>
        )}
        <div className="doc mt-10 border-t border-white/10 pt-2">{children}</div>
      </div>
    </section>
  );
}
