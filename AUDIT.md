# Web Interface Guidelines audit — ARES Coffee Roasters

Audited 13 Dec 2026 against the Vercel Web Interface Guidelines
(vercel-labs/agent-skills, `web-design-guidelines`). Findings from the
existing design, and the fix applied in this public build.

## Findings and fixes

1. **Bronze text contrast fails.** Ancient Bronze `#B8860B` on Parchment
   `#F5EFE6` is **2.85:1** — fails WCAG AA even for large text (3:1).
   Fix: bronze kept for decoration and on dark backgrounds (5.76:1 on
   Espresso Black); bronze *text* on parchment uses `#8A6508` (**4.66:1**).
   Espresso on parchment is 16.41:1, Crimson on parchment 10.29:1 — both pass.
2. **Tap-to-copy swatches were silent.** Copy feedback needs
   `aria-live="polite"` so screen readers announce it, plus a failure
   message that still gives the hex value. Applied.
3. **Badge background toggle state.** Preview switcher needs real
   `<button>`s with `aria-pressed`, keyboard focus visible, and state in
   the URL (`?badge=crimson`) so a chosen look can be shared. Applied.
4. **Reference board embedded at top of page.** A design reference image is
   not website content; it also costs load time. Removed from the public
   build — the site now opens with the brand itself.
5. **Images need dimensions + loading strategy.** Every `<img>` carries
   `width`/`height` (no layout shift), hero images use
   `fetchpriority="high"`, below-fold images use `loading="lazy"`,
   decorative images have `alt=""`. Applied.
6. **Focus states.** `:focus-visible` ring on every interactive element,
   never `outline: none` without replacement; skip link to main content;
   `scroll-margin-top` so the sticky header never covers an anchor target.
   Applied.
7. **Motion.** No `transition: all` (properties listed explicitly);
   `prefers-reduced-motion` disables transitions and smooth scrolling.
   Applied.
8. **Typography details.** `…` not `...`, curly quotes, non-breaking spaces
   in `250 g`, `tabular-nums` on prices and menu column, `text-wrap: balance`
   on headings, prices formatted with `Intl.NumberFormat("en-GB", GBP)`.
   Applied.
9. **Form basics.** Email field has a visible `<label>`, `type="email"`,
   `autocomplete="email"`, `inputmode="email"`, `spellcheck="false"`,
   placeholder ending `…`, inline error with focus moved to the field.
   The concept site says plainly that no list exists — no fake signup.
   Applied.
10. **Touch and layout.** `touch-action: manipulation`, intentional
    tap-highlight, `env(safe-area-inset-*)` padding, `overflow-x: hidden`,
    `min-w-0` on grid children so long words cannot break the layout.
    Applied.
11. **Honest labelling.** Concept brand, sample menu and sample prices are
    labelled on the page (hero-adjacent roast section, menu, footer) so a
    public visitor is never misled into thinking it is a live shop.
    Applied.
12. **Theming meta.** `theme-color` matches the parchment background,
    `color-scheme: light` declared, viewport allows zoom (no
    `user-scalable=no`). Applied.

## Automated checks

28/28 guideline checks pass on the shipped code (alt text, dimensions,
focus, reduced motion, aria-live, form attributes, Intl formatting,
URL state, sample labelling, and the rest), and `node --check` passes
on `script.js`.
