# Pixel Logic - Header Utility Alignment Plan

This document details the strategy for correcting the vertical alignment of the Theme and Help utility buttons in the header, ensuring a balanced, premium, and visually consistent look across all screen sizes.

---

## 1. Analysis of the Current Header Layout

1. **Current Sizing and Layout**:
   * The app shell is wrapped in `.app-container` which handles the top padding (including iOS safe areas):
     `padding: env(safe-area-inset-top, 16px) 16px env(safe-area-inset-bottom, 16px);`
   * The `.app-header` container uses a flexbox layout:
     ```css
     display: flex;
     justify-content: space-between;
     align-items: center;
     margin-bottom: 24px;
     padding-bottom: 12px;
     border-bottom: 1px solid var(--color-border);
     ```
   * It has **no top padding**, starting immediately at the top boundary of `.app-container`.

2. **Divergent Heights (The Root Cause)**:
   * The brand title section contains:
     * Title (`h1`): `24px` height (approx `28px` line-height).
     * Tagline: `9px` height (approx `12px` line-height).
     * Tagline margin-top: `2px`.
     * **Total text height**: $\approx 42\text{px}$ visual boundaries.
   * The utility buttons container (`.header-controls`) contains:
     * Individual `.icon-btn` buttons: `44px` height (standard hit target).
   * Because `align-items: center` is active on `.app-header`, the center of the $44\text{px}$ buttons aligns with the center of the $42\text{px}$ text block.
   * However, because `.app-header` has no `padding-top`, the button border-boxes extend upwards right against the top of the app container.
   * On mobile screens and small desktop viewports (Compact Mode), the top padding is reduced to `8px`, placing the buttons' outer borders a mere `8px` away from the edge of the viewport. This makes them look visually "stuck" or "cramped" against the screen top compared to the title text, which has internal padding/cap-height.

3. **Page Reuse**:
   * The `Header` component is rendered inside the main `App.tsx` shell, meaning it is shared equally between the **Level Picker** and the **Active Game View**. Any fix here will automatically apply to both screens.

---

## 2. Proposed Minimal Solution

Instead of using fragile positioning hacks, we will introduce a balanced, symmetrical top and bottom padding on `.app-header` itself. This pushes the content away from the viewport boundary, creating optical balance between the button boxes and the text.

1. **Update `.app-header` Padding**:
   We will add `padding-top` to `.app-header` so it is vertically centered relative to its border-bottom and container top:
   ```css
   .app-header {
     display: flex;
     justify-content: space-between;
     align-items: center;
     margin-bottom: 24px;
     padding-top: 12px; /* New: vertical balance padding */
     padding-bottom: 12px;
     border-bottom: 1px solid var(--color-border);
   }
   ```

2. **Adjust Compact Mode Media Query**:
   In Mobile Compact Mode, we will adjust the top padding of `.app-header` to scale down to `8px` or `10px` to save vertical space while keeping the buttons visually balanced:
   ```css
   @media (max-width: 360px) or (max-height: 700px) {
     .app-header {
       margin-bottom: 12px;
       padding-top: 8px; /* Compact balance padding */
       padding-bottom: 8px;
     }
   }
   ```

3. **Verify Safe-Area Compatibility**:
   Since `.app-container` already applies the `safe-area-inset-top` padding to the top of the page, the new `padding-top` on `.app-header` simply acts as a safe margin underneath the safe-area boundary, preventing clipping on physical iPhones.

---

## 3. Self-Critique of the Alignment Plan

* **Do buttons remain 44x44px?** Yes. We do not modify the dimensions of `.icon-btn` or `.header-controls`.
* **Are the title and utility actions aligned?** Yes. By using `align-items: center` and setting uniform vertical paddings on the header, both groups remain perfectly aligned relative to the header flow.
* **Is there safe-area regression risk?** No. Safe-area top padding is applied at the shell level (`.app-container`), so the header simply moves down safely inside it.
* **Does this break Level Picker header?** No. Symmetrical spacing on the header applies to all views identically.
* **Are layout files kept simple?** Yes. This is a CSS-only solution modifying just one stylesheet ruleset.
