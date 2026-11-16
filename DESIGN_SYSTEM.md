# CheckMyDomain design system

Source of truth: `src/app/tokens.css`. Tailwind reads the same tokens (`tailwind.config.ts`), so `bg-paper-2`, `text-ink-2`, `border-rule`, `bg-lime`, `bg-bone` and friends are the only colours available. Scene-specific CSS lives in `src/app/scene.css`; shared component classes live in `src/app/globals.css`.

**Idea:** every business name is an address, and the site shows whether yours is still free. CheckMyDomain is a tool site: an AI business name generator and a domain availability checker. The homepage opens on one example search taken apart into its steps, then moves onto a daylight sheet that presents the two tools.

## Colour (OKLCH)
| Token | Use |
|---|---|
| `paper` 16% 0.014 128 | Page ground, a tinted olive-black |
| `paper-2` / `paper-3` | Panels / raised and active surfaces |
| `rule` | Hairlines and dividers on dark |
| `ink` / `ink-2` / `muted` | Headings / body / secondary text and field edges |
| `lime` (brand, 94% 0.26 124) | Primary action, Free status, the active thing. Nothing decorative uses it |
| `lime-ink` | Text on lime |
| `bone` 93% 0.028 112 | The daylight sheet (the two tools). The only light surface |
| `bone-ink` / `bone-rule` | Text / hairlines on bone |
| `error` / `warn` | Failures and cautions only |

Lime never carries text on bone (too little contrast). On bone, emphasis is weight and ink.

## Type
Archivo, one variable family with a width axis, does everything.
- **Display** (h1, h2, `.display`, tool and step names): weight 800, width 64 to 68%, line-height 0.86 to 0.95. Sentence case always.
- **Body**: weight 400 at normal width, 16 to 20px, 1.55 line-height, 65ch measure.
- **Controls**: weight 700 at normal width.
- Azeret Mono (`.address`, `font-mono`) only for domain names, the product's material.

No tracked capitals, no eyebrow labels. Numbered markers appear only where order is real.

Scale: `--text-section` for section heads, hero and closing headline up to 10.5rem, tool names `clamp(2.5rem, 6vw, 5.25rem)`.

## Layout
- One container: `max-w-6xl`, 16px gutters on phones, 24px from `sm`.
- Everything is left-aligned. The only centred text is the single line under the finished board in the scene.
- Section rhythm: `py-24` on phones, `lg:py-36` on desktop.
- Breakpoints (Tailwind defaults): `sm` 640, `md` 768, `lg` 1024. The nav collapses below `md`; the scene uses its stacked arrangement below `lg`.
- Homepage order: scene (the four steps), the two tools (bone sheet), try-it panel with the example board, FAQ, closing call. Tool and document pages open with a left-aligned h1 and one lead sentence (`PageShell`).

## Radius and depth
| Token | Value | Use |
|---|---|---|
| `--radius-control` | 6px | Buttons, small controls |
| `--radius-card` | 10px | Panels, fields |
| `--radius-sheet` | 20 to 40px | Top corners of the bone sheet only |

There are no drop shadows on interface surfaces. Depth comes from the scene's real 3D layers and from the sheet sliding over the stage. The one shadow is under the floating domain card inside the model.

## Components
- **Buttons** (`.btn` plus one of): `.btn-primary` lime, fills with ink from the bottom on hover; `.btn-quiet` outlined, edge turns lime; `.btn-ink` dark on lime grounds; `.btn-dark` dark on bone, fills with lime. 52px tall.
- **Nav**: wordmark left, links with a lime underline that draws from the left. Below `md` it becomes a full-width drawer with display-size links; Escape closes it.
- **Tool row** (`.service`): large condensed name left; lead, points and its button right; hairline between rows. The name opens to full width under the pointer.
- **FAQ**: native `details`, plus turns to minus.
- **`.panel`**: the tool surface (paper-2, rule border, card radius).
- **`.sheet`**: bone surface with rounded top corners that rides over the section before it.
- **`PageShell`** and `.doc`: shared layout and prose styles for About, Contact, legal, blog and careers.

## Motion
One orchestrated piece: the opening scene. One example search, drawn in CSS, sits opened into four layers (describe, pick names, check domains, register). Scrolling lights each layer beside its caption, then closes them into one finished result board, and the tools sheet slides over it.

- `ScrollProgress` (`src/components/ScrollProgress.tsx`) is the whole engine, about 1 kB. It writes scroll progress to CSS variables (`--p` and named segments) and a `data-step` attribute; CSS does the rest with transforms and opacity only. No animation library is loaded.
- Everything else answers input: button fills, nav underlines, the FAQ toggle, tool names widening. The example address board resolves when it scrolls into view.
- `prefers-reduced-motion`, or no JavaScript: the scene is a still (the opened model beside the headline) with the four captions listed below it. Nothing is pinned.

## Writing
Plain verbs, sentence case, no invented numbers. Buttons say what happens: "Generate names" opens the name generator, "Check a domain" opens the checker.
