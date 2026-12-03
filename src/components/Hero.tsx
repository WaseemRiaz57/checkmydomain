import Link from "next/link";
import ScrollProgress, { type Segment } from "@/components/ScrollProgress";

// The scene's scroll script. Progress runs 0 to 1 over the pinned section.
const SEGMENTS: Segment[] = [
  { name: "h", from: 0, to: 0.09, ease: "out" }, // headline leaves, model takes the stage
  { name: "c", from: 0.6, to: 0.74, ease: "inOut" }, // layers close into one site
  { name: "k", from: 0.78, to: 1 }, // the services sheet slides over
];
const STEPS = [0.06, 0.2, 0.33, 0.46, 0.6];

const layers = [
  {
    title: "Describe",
    body: "Write what you're building in a sentence or two.",
  },
  {
    title: "Pick names",
    body: "Read the AI suggestions and keep the ones you like.",
  },
  {
    title: "Check domains",
    body: "See which extensions are open for each name you kept.",
  },
  {
    title: "Register",
    body: "Open a registrar when a domain is worth having.",
  },
];

// Illustrative example only, the same one the address board uses.
const TLDS = [".com", ".ai", ".io", ".co"];
const ROWS = [
  { name: "kilnwise", free: [false, true, true, false] },
  { name: "claybound", free: [true, true, false, true] },
  { name: "spinwheel", free: [false, false, false, false] },
  { name: "glazeful", free: [false, true, false, true] },
];

export default function Hero() {
  return (
    <ScrollProgress
      id="home"
      className="scene"
      labelledBy="hero-heading"
      segments={SEGMENTS}
      steps={STEPS}
    >
      <div className="scene-stage">
        <div className="scene-view">
          <div className="scene-hero mx-auto max-w-6xl px-4 sm:px-6">
            <h1 id="hero-heading" className="scene-title text-ink">
              Name your business, then check its domain.
            </h1>
            <p className="mt-5 max-w-[30rem] text-base leading-relaxed text-ink-2 min-[380px]:text-lg sm:mt-8 sm:text-xl">
              Get AI name ideas from a short description, or check any name
              you already have. Free, no signup.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
              <Link href="/tool" className="btn btn-primary">
                Generate names
              </Link>
              <Link href="/domain-checker" className="btn btn-quiet">
                Bulk domain checker
              </Link>
            </div>
          </div>

          <FlowModel />
        </div>

        <div id="steps" className="scene-captions">
          <h2 className="scene-captions-head">
            From a rough idea to a name you can register.
          </h2>
          <ol className="scene-caption-list">
            {layers.map((l, i) => (
              <li key={l.title} className="scene-caption" data-n={i + 1}>
                <p className="scene-count" aria-hidden="true">
                  {[0, 1, 2, 3].map((n) => (
                    <span key={n} data-on={n <= i ? "" : undefined} />
                  ))}
                </p>
                <h3>{l.title}</h3>
                <p>{l.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <p className="scene-final" aria-hidden="true">
          From a rough idea to a name you can register.
        </p>
      </div>
    </ScrollProgress>
  );
}

/**
 * One example search, drawn in CSS and split into the four layers the
 * captions describe: the description, the names, the domain checks and the
 * one worth registering. Purely illustrative, so it is hidden from
 * assistive tech.
 */
function FlowModel() {
  return (
    <div className="rig-pos" aria-hidden="true">
      <div className="rig">
        <div className="rig-shadow" />

        {/* 1 · describe */}
        <div className="layer" data-l="1">
          <div className="layer-face m-base">
            <div className="m-bar">
              <span className="m-field">Online pottery classes for beginners</span>
              <span className="m-go">Generate names</span>
            </div>
            {ROWS.map((r, i) => (
              <div key={r.name} className="m-row" style={{ top: `${3.4 + i * 5.4}em` }}>
                <span className="m-name wire" />
                {TLDS.map((t, c) => (
                  <span key={t} className="m-cell wire" style={{ left: `${17.2 + c * 5.5}em` }} />
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* 2 · names */}
        <div className="layer" data-l="2">
          <div className="layer-face">
            {ROWS.map((r, i) => (
              <div key={r.name} className="m-row m-row-clear" style={{ top: `${3.4 + i * 5.4}em` }}>
                <span className="m-name m-name-text">{r.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 3 · domain checks */}
        <div className="layer" data-l="3">
          <div className="layer-face">
            {ROWS.map((r, i) => (
              <div key={r.name} className="m-row m-row-clear" style={{ top: `${3.4 + i * 5.4}em` }}>
                {r.free.map((free, c) => (
                  <span key={TLDS[c]} className="m-cell m-cell-text" style={{ left: `${17.2 + c * 5.5}em` }}>
                    <i>{TLDS[c]}</i>
                    <b data-free={free ? "" : undefined}>{free ? "Free" : "Taken"}</b>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* 4 · register */}
        <div className="layer" data-l="4">
          <div className="layer-face">
            <div className="m-found">
              <span className="m-domain">claybound.com</span>
              <span className="m-note">Free to register</span>
              <span className="m-open">Open registrar</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
