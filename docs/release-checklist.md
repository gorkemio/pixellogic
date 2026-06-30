# Release Checklist

This document details the checklist that must be passed before shipping **Pixel Logic** PWA to production.

---

## 1. Pre-Release Auditing

### PWA Validation
- [ ] Manifest file is built and loaded at `/games/pixellogic/manifest.webmanifest` (or `/manifest.webmanifest` for subdomain).
- [ ] Manifest contains: `name`, `short_name`, `theme_color`, `background_color`, `display: standalone`, and icons block.
- [ ] Service worker registers successfully in the console.
- [ ] No root-relative asset imports (`/assets/...`) exist in the index.html template (replaced by relative paths).

### Audio Verification
- [ ] Sound starts disabled.
- [ ] AudioContext initiates *only* after direct click interaction.
- [ ] Volume levels are soft and non-distracting.
- [ ] Swipe drag does not spam sounds.
- [ ] Node cleanup occurs after oscillator stops.

### Responsive Visuals
- [ ] Header Theme, Help, and Sound toggle buttons align horizontally.
- [ ] Sound toggle has a touch target $\ge 44\text{px}$.
- [ ] Active board fits vertically on a $1366 \times 768$ laptop screen without a page scrollbar.
- [ ] Active board fits vertically on a $320 \times 568$ compact mobile view.

---

## 2. Automated Quality Checks
- [ ] `npm run lint` passes with no warnings.
- [ ] `npm run typecheck` compiles cleanly.
- [ ] `npm run test` reports 100% success on all logic and integration specs.
- [ ] `npm run build` bundles the assets cleanly.
