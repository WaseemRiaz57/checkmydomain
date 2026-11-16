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
    title: "Web development",
    body: "We write the code ourselves, without page builders or bloated themes, so the site opens quickly on a phone with two bars of signal.",
  },
  {
    title: "Design",
    body: "Colour, type and layout drawn for your business, so the site looks like your shop and not like the template down the street.",
  },
  {
    title: "Content and SEO",
    body: "Clear pages about what you sell, written and structured so Google understands them and customers act on them.",
  },
  {
    title: "Local search",
    body: "Your Google Business Profile, map listing and reviews set up properly, so people nearby find you first.",
  },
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
              The domain is only the address.{" "}
              <span className="sm:block">We build the place.</span>
            </h1>
            <p className="mt-5 max-w-[30rem] text-base leading-relaxed text-ink-2 min-[380px]:text-lg sm:mt-8 sm:text-xl">
              CheckMyDomain is a web studio for local businesses. We design
              and build fast websites, get them found on Google, and keep them
              working.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
              <Link href="/contact" className="btn btn-primary">
                Start a project
              </Link>
              <Link href="/#services" className="btn btn-quiet">
                See what we do
              </Link>
            </div>
          </div>

          <SiteModel />
        </div>

        <div className="scene-captions">
          <h2 className="scene-captions-head">
            Four kinds of work go into one good website.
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

        <p className="scene-final">
          One website. All four, working together.
        </p>
      </div>
    </ScrollProgress>
  );
}

/**
 * A small bakery website drawn in CSS and split into the four layers the
 * captions describe. Purely illustrative, so it is hidden from assistive tech.
 */
function SiteModel() {
  return (
    <div className="rig-pos" aria-hidden="true">
      <div className="rig">
        <div className="rig-shadow" />

        {/* 1 · structure */}
        <div className="layer" data-l="1">
          <div className="layer-face m-base">
            <div className="m-chrome">
              <i /><i /><i />
              <span className="m-address wire" />
            </div>
            <span className="m-pos m-nav wire" />
            <span className="m-pos m-awning wire" />
            <span className="m-pos m-head wire" />
            <span className="m-pos m-sub wire" />
            <span className="m-pos m-btns wire" />
            <span className="m-pos m-img wire" />
            <span className="m-pos m-tile m-tile-1 wire" />
            <span className="m-pos m-tile m-tile-2 wire" />
            <span className="m-pos m-tile m-tile-3 wire" />
          </div>
        </div>

        {/* 2 · design */}
        <div className="layer" data-l="2">
          <div className="layer-face">
            <span className="m-pos m-page" />
            <span className="m-pos m-awning m-awning-fill" />
            <span className="m-pos m-img m-img-fill">
              <b />
            </span>
            <span className="m-pos m-tile m-tile-1 m-fill-a" />
            <span className="m-pos m-tile m-tile-2 m-fill-b" />
            <span className="m-pos m-tile m-tile-3 m-fill-c" />
          </div>
        </div>

        {/* 3 · content */}
        <div className="layer" data-l="3">
          <div className="layer-face">
            <span className="m-address m-address-text">marigoldbakery.com</span>
            <span className="m-pos m-nav m-nav-text">
              <b>Marigold Bakery</b>
              <span>Menu</span>
              <span>Order</span>
              <span>Find us</span>
            </span>
            <span className="m-pos m-head m-head-text">
              Bread worth getting up for.
            </span>
            <span className="m-pos m-sub m-sub-text">
              Baked on Mill Street every morning from 5.
            </span>
            <span className="m-pos m-btns m-btns-text">
              <b>Order ahead</b>
              <span>Get directions</span>
            </span>
            <span className="m-pos m-tile m-tile-1 m-tile-text">Sourdough</span>
            <span className="m-pos m-tile m-tile-2 m-tile-text">Pastry</span>
            <span className="m-pos m-tile m-tile-3 m-tile-text">Cakes to order</span>
          </div>
        </div>

        {/* 4 · local search */}
        <div className="layer" data-l="4">
          <div className="layer-face">
            <div className="m-found">
              <span className="m-query">bakery near me</span>
              <div className="m-result">
                <span className="m-pin" />
                <div>
                  <b>Marigold Bakery</b>
                  <span>Bakery on Mill Street. Open now.</span>
                </div>
              </div>
              <div className="m-actions">
                <span>Directions</span>
                <span>Call</span>
                <span>Website</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
