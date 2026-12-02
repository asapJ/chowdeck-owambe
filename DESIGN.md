# Design System — Chowdeck Owambe

## Visual Direction

- **Mode:** Operate (mobile-first 5-step guest RSVP, Aso Ebi dispatch, gifting, and verified pass flow)
- **Framing:** Single-column `460px` centered web app on desktop over a warm stone-ivory backdrop (`#EDE9DF`), full-bleed on mobile (`<= 540px`) without artificial phone-bezel chrome.

## Palette & Tokens (`src/styles/tokens.css`)

| Role | Token | Value | Usage |
| --- | --- | --- | --- |
| Backdrop | `--bg-backdrop` | `#EDE9DF` | Desktop outer stage |
| Primary Surface | `--bg-surface` | `#FAF7F0` | App canvas & warm ivory ground |
| Elevated Surface | `--bg-elevated` | `#FFFFFF` | Cards, form inputs, gate pass |
| Selected Tint | `--bg-tint-green` | `#EEF7F3` | Active schedule, meal, fabric, registry rows |
| Brand Forest | `--chow-forest` | `#0C513F` | Top bar, invite hero, pass header, headings |
| Brand Forest Deep | `--chow-forest-deep` | `#083A2D` | Step navigation rail |
| Primary Action | `--chow-sea-green` | `#048C5D` | Primary CTAs, active borders, prices |
| Accent Amber | `--chow-amber` | `#FFC519` | Active step tab, `₦0 Free` badge, selection highlight |
| Owambe Gold | `--chow-gold` | `#B88B28` | Secondary CTA border, invite hero border |
| Cream Gold | `--chow-cream-gold` | `#FDF3D7` | Chowdeck Relay card, Sunday Recovery Perk card |
| Primary Ink | `--ink-primary` | `#0E2019` | Body and pass details |
| Secondary Ink | `--ink-secondary` | `#3E534A` | Descriptions and muted labels (`>= 4.5:1`) |

## Typography

- **UI Sans:** `Figtree` (`400`, `500`, `600`, `700`, `800`) — crisp legibility for Nigerian Naira (`₦`) prices, form controls, and navigation, with `font-variant-numeric: tabular-nums` on all prices, step labels, and live clock readouts.
- **Display Serif:** `Spectral` (`500`, `600`, `700`, italic) — reserved for the couple's names, screen titles, and the `Owambe` brand sub-mark.

## Component & Interaction Grammar

- **Semantic Controls:** All interactive rows (schedule options, meal choices, Aso Ebi fabric cards, registry items, segmented toggles) are native `<button>` elements with `role="radio"` / `aria-checked` or `aria-pressed` states and keyboard `:focus-visible` outlines.
- **Iconography:** Single-weight (`1.9`–`2.5` stroke) inline SVG icon set in `src/components/Icons.tsx` — zero raw emojis in UI controls.
- **Ticket Pass:** Perforated stub divider (`pass-perforation`) separating the verified Forest header & live WAT clock from the guest details and deterministic `21x21` SVG QR matrix.
- **Motion:** Subtle `280ms` exponential ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`) screen entrance, disabled under `prefers-reduced-motion: reduce`.
