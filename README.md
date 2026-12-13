# ARES Coffee Co. — Boldly Brewed.

Coffee shop site built from Ant's own design set (13 Dec 2026): shop
building, packaging, pastry bags, social grid and Athens menu card.
Olive, terracotta and cream, Greek meander trim, ARES repeat.

Press **Website | Brand** at the top to switch views:
- Website — shop hero, menu with basket (€, as printed on the menu card),
  pressable products (the Spiced Fig & Dark Cacao bag turns front / angle /
  back / side), bakery, story.
- Brand — packaging on the counter, colour system (press to copy hex),
  meander pattern, social grid, Our Story as printed on the bag.

## Stack

Plain HTML, CSS and vanilla JavaScript. No build step, no tracking.
Deploys as a static site on Vercel from GitHub `main`.

- `index.html` — page structure and copy
- `styles.css` — olive / terracotta / cream design system
- `script.js` — Website|Brand toggle, menu basket, product dialogs
- `assets/boldly/` — Ant's designs optimised to WebP. The `.svg` files are
  text wrappers embedding the same WebP (the GitHub connector pushes
  UTF-8 text only, so images travel inside SVG); `.webp` copies sit beside
  them locally. Originals live in `~/workspace/your_files/ares-packaging/`.
- `assets/ares-symbol.svg`, `assets/ares-icon.svg` — keeper helmet mark
- `assets/og-image.png` — share image

## Facts rule

Menu names and € prices are exactly as printed on Ant's menu card
(ARES Coffee Co. • Athens). The bag carries no price in his designs, so
none is shown. No invented address, hours, reviews or phone. The
arescoffee.com printed on the pack is for show only and is not linked.
Basket plans an order and totals it; payment is not taken on the site.

## Run locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```
