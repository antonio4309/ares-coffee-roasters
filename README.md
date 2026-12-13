# ARES Coffee Roasters

A Greek-inspired concept coffee brand site — parchment, espresso black,
ancient bronze and crimson, with the ARES Spartan helmet as the core mark.

**Concept brand / portfolio piece.** Not a trading coffee shop; the menu and
all prices are samples, labelled as such on the page.

## Stack

Plain HTML, CSS and a little vanilla JavaScript. No build step, no tracking,
no network calls. Deploys as a static site on Vercel.

- `index.html` — page structure and copy
- `styles.css` — Greek parchment design system
- `script.js` — badge preview (URL-synced), tap-to-copy palette,
  `Intl.NumberFormat` prices, honest concept-site form handling
- `assets/` — ARES helmet SVGs (exact keeper paths)
- `AUDIT.md` — Web Interface Guidelines audit and fixes applied

## Design rules

- The helmet mark never changes; brand worlds expand around it.
- Palette: Parchment `#F5EFE6`, Espresso Black `#151110`,
  Ancient Bronze `#B8860B`, Crimson Roast `#6A1B1B`.
- Bronze `#B8860B` is decoration / on-dark only (2.85:1 on parchment);
  bronze text uses `#8A6508` (4.66:1).
- Motto: Think. Act. Remember.

## Run locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```
