# ARES Coffee Roasters

A Greek-inspired coffee brand site — parchment, espresso black,
ancient bronze and crimson, with the ARES Spartan helmet as the core mark.

Shopfront site: cold and hot drinks in glass, bean bags, category circles,
manifesto, reserve-a-table form, combos, reviews and gallery — one identity
system in espresso, bronze, crimson and parchment.

## Stack

Plain HTML, CSS and a little vanilla JavaScript. No build step, no tracking,
no network calls. Deploys as a static site on Vercel.

- `index.html` — page structure and copy
- `styles.css` — Greek parchment design system
- `script.js` — hero rotation, basket, motion layer,
  `Intl.NumberFormat` prices, honest form handling
- `assets/` — drink/bag cut-outs with the exact keeper helmet badge, helmet SVGs, share image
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
