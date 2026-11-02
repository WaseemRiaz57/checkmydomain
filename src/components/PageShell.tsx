import type { ReactNode } from "react";

type Props = {
  title: string;
  intro?: ReactNode;
  children?: ReactNode;
};

export default function PageShell({ title, intro, children }: Props) {
  return (
    <>
      <section className="px-4 pt-16 sm:px-6 md:pt-24">
        <div className="mx-auto max-w-6xl">
          <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-ink sm:text-6xl">
            {title}
          </h1>
          {intro && (
            <p className="mt-6 max-w-prose text-lg leading-relaxed text-ink-2">
              {intro}
            </p>
          )}
        </div>
      </section>
      <section className="px-4 pb-24 pt-10 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="doc max-w-3xl border-t border-rule pt-2">{children}</div>
        </div>
      </section>
    </>
  );
}
