# Design system: BearTracker

The site's visual language, so future pages and edits stay consistent. All
values live as CSS variables at the top of `docs/style.css`. Change them there,
never inline.

## Color

| Token | Value | Use |
|---|---|---|
| `--canvas` | `#ffffff` | Catalogue bands, cards |
| `--black` | `#000000` | Storytelling bands, footer (true black, never near-black) |
| `--elevated` | `#16181a` | The one surface step above black (timeline panel) |
| `--ink` | `#222222` | Text on white |
| `--muted` | `#6a6a6a` | Secondary text (5.4:1 on white) |
| `--brand` | `#494fdf` | Focus rings, the filter bar's Reset button. Nothing else. |
| `--gru` / `--svr` / `--fsb` / `--hack` | `#e61e49` / `#007bc2` / `#00a87e` / `#ec7e00` | **Data only**: dots, bars, fingerprints. Never button surfaces. |
| `--*-d` variants | `#e8345a` / `#2b8ad8` / `#0f9d7a` / `#d9740c` | The same four, tuned for the black bands |

Both service palettes pass a colorblind-separation check (the dataviz validator) on their own surface. Text on a service color uses that color darkened 30% to keep WCAG AA contrast.

## Type

- **Wix Madefor Display** (500/600/700): headings and figures. Display sizes tighten with size: `letter-spacing` from -0.01em to -0.025em, `line-height` 1.0 at the largest size.
- **Wix Madefor Text** (400–700): everything else. `font-variant-numeric: tabular-nums` site-wide so dates and counts align.
- Self-hosted in `docs/fonts/` under the SIL Open Font License (`docs/fonts/OFL.txt`). No third-party font requests.
- Sentence case everywhere. No all-caps labels, no small labels above headings.

## Shape and depth

`--r-sm` 8px (chips, small tiles) · `--r-md` 14px (cards) · `--r-lg` 20px (sheet) · `--r-xl` 28px (timeline panel) · `--r-full` (every button and pill).
One shadow (`--float`), only on things that float: the filter bar, card on hover, sticky profile card, tooltip.

## Logo and favicon

- **The bear:** an original low-poly bear head in black, snarling, with angry eyes and visible pupils. Rounded ears set wide apart keep it reading as a bear, not a cat. It's drawn as SVG in `GLYPH` in `docs/common.js` (the nav logo, with faint facet lines) and in `docs/favicon.svg` (the browser tab icon, without facet lines, which vanish at 16px).
- **The favicon switches to white** when the browser's tab bar is dark (a `prefers-color-scheme` rule inside the SVG), so it never disappears.
- **PNG fallbacks:** `favicon-32.png` for older browsers, and `apple-touch-icon.png` (180px, on white) for phone home screens.
- If you change the bear, change both drawings, then re-export the two PNGs.

## Pages

| Page | Pattern |
|---|---|
| `index.html` Overview | Black hero: headline, filter pill, timeline panel, stats. White bands: latest operations, targets, table. Operations open in a side sheet (`<dialog>`). |
| `actors.html` Actors | Service pills, then per organization: profile header and a grid of listing cards with fingerprint plates. |
| `actor.html?id=…` Actor | Black name band; listing-detail columns (purpose, malware, techniques by tactic, operations) and a sticky profile card. |
| `techniques.html` Techniques | Tactic strip (tabs), search, evidence toggle, technique × actor grid. |

## Rules

- Spend boldness in one place per page: the hero headline and timeline on Overview, the actor's name on a profile.
- Color encodes the service and nothing else. Every colored mark also has a text label, legend or table, so meaning is never color-only.
- Every interactive element is reachable by keyboard and shows a visible focus ring.
- Motion only answers an action (the sheet sliding in) and is switched off under `prefers-reduced-motion`.
