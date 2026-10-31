# CheckMyDomain design system

Dark surface, one loud lime. Everything else stays quiet so lime means "available / act here".

## Color
| Token | Value | Use |
|---|---|---|
| `dark-bg` | `#0A0A0F` | Page background (flat, no gradients) |
| `lime` | `#CCFF00` | Primary action, "Free" status, one CTA block per page |
| `white` / `slate-300` | | Headings / body on dark |
| `slate-400` | | Secondary text |
| `white/10` | | Hairline borders and dividers |
| Hosting banner | `#14160A` + `lime/20` border | Affiliate bar, kept in theme |

Dark text on lime, lime text only on dark. Taken = muted + strikethrough, not red.

## Typography
- Display: Bricolage Grotesque (`font-display`, applied to h1-h3), weights 600-800, tracking -0.03em, leading ~1.05.
- Body: Hanken Grotesk (`font-sans`), 16-18px, relaxed leading, max ~65ch.
- Scale: hero 2.6rem to 4.5rem; section h2 4xl to 5xl; item titles xl; meta xs.
- Sentence case. No all-caps labels or eyebrows.

## Buttons
- Primary: lime fill, dark bold text, `rounded-xl`, `px-6 py-3.5`. Hover lifts 2px with a hard-offset lime shadow; arrow nudges.
- On lime blocks: dark fill, lime text.
- Secondary: text link with 2px lime underline, full lime on hover.
- Focus: global 2px lime outline, 3px offset.

## Surfaces
- Panels: `rounded-2xl`, `border-white/10`, bg `#0F100D`. No glass blur or glow.
- Lists use hairline dividers, not boxed cards.
- Radii: 6-8px chips, 12px buttons, 16px panels, 32px CTA block.

## Navigation
- Sticky hosting bar over a 64px nav. Logo is a lime `.m` tile plus wordmark.
- Desktop: text links + lime "Name generator" button. Below 768px: 44px menu button, full-width drawer, Escape closes, lime CTA at the bottom.
- Skip link to `#main-content`.

## Breakpoints
Tailwind defaults: `md 768` (nav switches), `lg 1024` (hero and sections go two-column). 16px gutter on mobile, 24px from `sm`, max width 80rem.

## Motion
- One orchestrated moment: the hero name board resolves cell by cell on load.
- TLD marquee is CSS only (38s linear), pauses on hover/focus.
- Everything else responds to input. `prefers-reduced-motion` shows final states and stops the marquee.

## Content
Name things by what the user does: "Generate business names", "Check domains". No unverifiable claims.

Scope note: this covers the domain tool site. Product cards and cart patterns from the e-commerce brief don't apply here.
