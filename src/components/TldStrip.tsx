const TLDS = [
  ".com", ".ai", ".io", ".co", ".app", ".dev", ".net", ".org",
  ".xyz", ".tech", ".store", ".shop", ".online", ".me", ".studio", ".cloud",
];

export default function TldStrip() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {TLDS.map((t) => (
        <li
          key={t + hidden}
          className="px-6 font-display text-3xl font-semibold tracking-tight text-slate-600 transition-colors hover:text-lime sm:px-8 sm:text-4xl"
        >
          {t}
        </li>
      ))}
    </ul>
  );

  return (
    <section
      aria-label="Supported domain extensions"
      className="cmd-marquee overflow-hidden border-y border-white/10 py-6"
      style={{
        maskImage:
          "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
      }}
    >
      <div className="cmd-marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
