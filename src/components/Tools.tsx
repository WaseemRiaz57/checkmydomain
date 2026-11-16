import HeroPanel from "@/components/HeroPanel";
import NameBoard from "@/components/NameBoard";

export default function Tools() {
  return (
    <section
      id="tools"
      aria-labelledby="tools-heading"
      className="relative z-10 border-t border-rule bg-paper px-4 py-24 sm:px-6 lg:py-36"
    >
      <div className="mx-auto max-w-6xl">
        <h2 id="tools-heading" className="display max-w-[13em] text-ink">
          Not open yet? Start with the name.
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-2">
          Our free tools suggest business names and show which domains are
          still available. No signup, and no obligation to hire us afterwards.
        </p>

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <HeroPanel />
          <NameBoard />
        </div>
      </div>
    </section>
  );
}
