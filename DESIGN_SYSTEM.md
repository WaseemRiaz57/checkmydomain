# CheckMyDomain design system

Built with Hallmark as a custom identity (no catalog theme). Source of truth: `src/app/tokens.css`; Tailwind reads the same tokens (`tailwind.config.ts`), so classes like `bg-paper-2`, `text-ink-2`, `border-rule`, `bg-lime` are the only colours available.

**Idea:** every business name is an address, and the site shows whether yours is still free. Lime means free or act here, and nothing else uses it.

## Colour (OKLCH)
| Token | Use |
|---|---|
| `paper` 16% 0.014 128 | Page ground, a tinted olive-black |
| `paper-2` / `paper-3` | Panels / raised and active surfaces |
| `rule` | Hairlines and dividers |
| `ink` / `ink-2` / `muted` | Headings / body / secondary text and field edges |
| `lime` (brand, 94% 0.26 124) | Primary action, Free status, links in documents |
| `lime-ink` | Text on lime |
| `error` / `warn` | Failures and cautions only |

## Type
Rethink Sans for everything, 400 to 800. Azeret Mono (`.address`, `font-mono`) only for domain names, because they are the product's material. Sentence case, no tracked capitals, no eyebrows. Heads tight at -0.03em, body 16 to 18px, 65ch measure.

## Layout
One container, `max-w-6xl`, 16/24px gutters; document text at 3xl, tools at the full container. Every page opens with a left-aligned h1 and one lead sentence; the work or document starts in the next section. Nav and footer are shared, with the lightning-bolt wordmark.

## Components
- `.panel`: the one surface (paper-2, rule border, 14px radius). Controls inside use `rounded-lg`.
- Primary button: lime fill, `lime-ink` text, 12 to 14px radius, lifts 2px on hover.
- Fields: `bg-paper` with a `muted/60` edge (3:1 on the panel).
- `PageShell`: shared layout for About, Contact, legal, blog and careers. `.doc` styles its prose.
- Hero: tabbed two-door search (Generate names / Check a domain) plus the example address board.

## Motion
One moment: the address board resolving. Everything else answers input. `prefers-reduced-motion` shows final states.

## Gates
Checked with Hallmark's `sloplint --render`: 0 FAIL, 0 open Reflex; the waivers are stamped in `globals.css`.
