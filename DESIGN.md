# Design System — Chowdeck Owambe

## Visual Direction

- **Mode:** Operate (5-step guest RSVP, Aso Ebi dispatch, gifting, and verified gate pass)
- **Layout Architecture:** Full-width sticky Chowdeck Forest header with continuous 5-step progress rail (`01 Invite` → `05 Pass`). Below, a responsive two-column split stage (`1060px` max-width on desktop: open-canvas workspace on the left, sticky live `GuestLedger` pass preview on the right; single-column with sticky bottom CTA bar on mobile `<= 860px`).

## Palette & Tokens (`src/styles/tokens.css`)

| Role | Token | Value | Usage |
| --- | --- | --- | --- |
| Canvas Ground | `--bg-canvas` | `#F7F6F2` | Architectural warm-paper page ground |
| Surface | `--bg-surface` | `#FFFFFF` | Interactive cards, inputs, ledger, mobile CTA bar |
| Selected Tint | `--bg-tint-green` | `#ECF6F1` | Active schedule, meal, fabric, and registry selections |
| Brand Forest | `--chow-forest` | `#0C513F` | Sticky header, ledger header, headings, primary ink |
| Brand Forest Deep | `--chow-forest-deep` | `#07392C` | Step progress rail background |
| Primary Action | `--chow-sea-green` | `#048C5D` | Primary CTAs, completed step underline, prices |
| Accent Amber | `--chow-amber` | `#FFC519` | Active step indicator, price/free tags, invitation pill |
| Cream Gold | `--chow-cream-gold` | `#FDF4D8` | Chowdeck Relay dispatch panel & Sunday Recovery Perk |
| Hairline Border | `--border-hairline` | `#E2E5E0` | `1px` structural dividers |

## Typography

- **Display:** `Bricolage Grotesque` (`600`, `700`, `800`) — couple headline, page titles, section headings, and brand wordmark.
- **UI & Body:** `Onest` (`400`, `500`, `600`, `700`, `800`) — form controls, descriptions, and tabular Naira (`₦`) numerals (`font-variant-numeric: tabular-nums`).

## Component & Interaction Grammar

- **Live Guest Ledger (`src/components/GuestLedger.tsx`):** Persistent right-hand concierge ticket stub with perforated divider and live WAT clock that reflects guest name, seat status, meal, Aso Ebi Relay route, gifting selection, and checkout total in real time.
- **Accessible Controls:** Native `<button>` elements with `role="radio"`, `aria-checked`, `aria-selected`, and `aria-pressed` states, paired with `:focus-visible` outlines.
- **Iconography:** Single-weight inline SVG icon set in `src/components/Icons.tsx`.
