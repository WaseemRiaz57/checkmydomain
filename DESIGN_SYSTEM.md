# CheckMyDomain design system

Source of truth: `src/app/tokens.css`. Tailwind reads the same tokens (`tailwind.config.ts`), so `bg-paper-2`, `text-ink-2`, `border-rule`, `bg-lime`, `bg-bone` and friends are the only colours available. Scene-specific CSS lives in `src/app/scene.css`; shared component classes live in `src/app/globals.css`.

**Idea:** the domain is only the address; we build the place. CheckMyDomain is a web studio for local businesses, and the free naming and domain tools are how people first meet it. The site opens at night on a shopfront being put together and moves into daylight when it lists what the studio does.

## Colour (OKLCH)
| Token | Use |
|---|---|
| `paper` 16% 0.014 128 | Page ground, a tinted olive-black |
| `paper-2` / `paper-3` | Panels / raised and active surfaces |
| `rule` | Hairlines and dividers on dark |
| `ink` / `ink-2` / `muted` | Headings / body / secondary text and field edges |
| `lime` (brand, 94% 0.26 124) | Primary action, Free status, the active thing. Nothing decorative uses it |
| `lime-ink` | Text on lime |
| `bone` 93% 0.028 112 | The daylight sheet (services). The only light surface |
| `bone-ink` / `bone-rule` | Text / hairlines on bone |
| `error` / `warn` | Failures and cautions only |

Lime never carries text on bone (too little contrast). On bone, emphasis is weight and ink.

## Type
Archivo, one variable family with a width axis, does everything.
- **Display** (h1, h2, `.display`, service and step names): weight 800, width 64 to 68%, line-height 0.86 to 0.95. Condensed like lettering over a shop door. Sentence case always.
- **Body**: weight 400 at normal width, 16 to 20px, 1.55 line-height, 65ch measure.
- **Controls**: weight 700 at normal width.
- Azeret Mono (`.address`, `font-mono`) only for domain names, the product's material.

No tracked capitals, no eyebrow labels. Numbers appear only where order is real (the process steps).

Scale: `--text-section` for section heads, hero and closing headline up to 10.5rem, service names `clamp(2.25rem, 5.6vw, 4.75rem)`.

## Layout
- One container: `max-w-6xl`, 16px gutters on phones, 24px from `sm`.
- Everything is left-aligned. The only centred text is the single line under the finished site in the scene.
- Section rhythm: `py-24` on phones, `lg:py-36` on desktop.
- Breakpoints (Tailwind defaults): `sm` 640, `md` 768, `lg` 1024. The nav collapses below `lg`; the scene switches to its stacked phone arrangement below 768.
- Homepage order: scene, services (bone sheet), process, free tools, FAQ, closing call. Tool and document pages open with a left-aligned h1 and one lead sentence (`PageShell`).

## Radius and depth
| Token | Value | Use |
|---|---|---|
| `--radius-control` | 6px | Buttons, small controls |
| `--radius-card` | 10px | Panels, fields |
| `--radius-sheet` | 20 to 40px | Top corners of the bone sheet only |

There are no drop shadows on interface surfaces. Depth comes from the scene's real 3D layers and from the sheet sliding over the stage. The one shadow is under the floating search card inside the model.

## Components
- **Buttons** (`.btn` plus one of): `.btn-primary` lime, fills with ink from the bottom on hover; `.btn-quiet` outlined, edge turns lime; `.btn-ink` dark on lime grounds. 52px tall, 40px in the nav.
- **Nav**: wordmark left, links with a lime underline that draws from the left, one primary action. Below `lg` it becomes a full-width drawer with display-size links; Escape closes it.
- **Service row** (`.service`): large condensed name left, one or two sentences right, hairline between rows. The name opens to full width under the pointer.
- **Process step** (`.step`): numbered marker on a rail. The rail fills and steps light as they are reached.
- **FAQ**: native `details`, plus turns to minus.
- **`.panel`**: the tool surface (paper-2, rule border, card radius).
- **`.sheet`**: bone surface with rounded top corners that rides over the section before it.
- **`PageShell`** and `.doc`: shared layout and prose styles for About, Contact, legal, blog and careers.

## Motion
One orchestrated piece: the opening scene. A small bakery website, drawn in CSS, sits opened into four layers (structure, design, content, local search). Scrolling lights each layer beside its caption, then closes them into one finished site, and the services sheet slides over it.

- `ScrollProgress` (`src/components/ScrollProgress.tsx`) is the whole engine, about 1 kB. It writes scroll progress to CSS variables (`--p` and named segments) and a `data-step` attribute; CSS does the rest with transforms and opacity only. No animation library is loaded.
- Everything else answers input: button fills, nav underlines, the FAQ toggle, service names widening.
- `prefers-reduced-motion`, or no JavaScript: the scene is a still (the opened model beside the headline) with the four captions listed below it. Nothing is pinned.

## Writing
Plain verbs, sentence case, no prices and no invented numbers. Projects are "quoted for your business". Buttons say what happens: "Start a project" always leads to `/contact`.
