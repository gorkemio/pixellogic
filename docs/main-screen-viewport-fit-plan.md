# Pixel Logic - Main Screen Viewport Fit Plan

This document details the strategy for ensuring that the active game screen fits cleanly inside various dikey (vertical) viewports without requiring scrolling. It defines height budgets, responsive adjustments, risk factors, and testing procedures.

---

## 1. Current Layout Height Budget Analysis
Based on `src/App.css` and the rendered DOM structure, the height consumption of each component on the active game view is calculated below:

1. **Header (`.app-header`)**:
   * Content: Brand name, tagline, Theme & Help buttons.
   * Vertical Sizing:
     * Padding: `12px` top, `12px` bottom.
     * Font-size (Title): `24px` (~28px line-height).
     * Tagline: `9px` (~12px line-height).
     * Border: `1px`.
     * Bottom Margin: `24px`.
   * **Total Height**: $12 \times 2 + 28 + 12 + 1 + 24 = 89\text{px}$.

2. **Metadata Panel (`.meta-panel`)**:
   * Content: Level name, Pack title, Moves, Best record.
   * Vertical Sizing:
     * Padding: `10px` top, `10px` bottom.
     * Value text line-height: ~16px.
     * Label text line-height: ~12px.
     * Gap: `2px`.
     * Border: `2px` (top + bottom).
     * Container Gap (from `.game-container`): `16px` margin-bottom equivalent.
   * **Total Height**: $10 \times 2 + 16 + 12 + 2 + 2 + 16 = 68\text{px}$.

3. **Tool Controls (`.controls-panel`)**:
   * Content:
     * Fill/Mark switcher: `3px` padding top/bottom + `10px` vertical button paddings + `15px` line-height + `2px` border = `40px`.
     * Actions row (Undo, Restart, Hint, Levels): `12px` vertical paddings + `11px` line-height + `4px` gap + `18px` icon + `2px` border = `59px`.
     * Inter-row gap: `12px`.
     * Container Gap (from `.game-container`): `16px` margin-top equivalent.
   * **Total Height**: $40 + 59 + 12 + 16 = 127\text{px}$.

4. **Padding & Safe Area Overheads**:
   * App outer container padding: `16px` top + `16px` bottom + iOS safe-area inserts.
   * **Total Height**: $\ge 32\text{px}$.

5. **Puzzle Board Container (`.nonogram-board`)**:
   * Currently, the board width is defined as `100%` (max 600px minus outer paddings), and it has `aspect-ratio: 1`.
   * This means the board height is *directly tied to the viewport width*.
   * On mobile viewports:
     * Width 390px (iPhone 13): Board size = $390 - 32 = 358\text{px}$.
     * Width 320px (iPhone SE): Board size = $320 - 32 = 288\text{px}$.
     * Width 430px (iPhone 14 Pro Max): Board size = $430 - 32 = 398\text{px}$.
   * On desktop viewports (width $\ge 600\text{px}$):
     * Board size reaches the max container width = $600 - 32 = 568\text{px}$.

---

## 2. The Root Cause of Vertical Overflow
The puzzle board scales exclusively based on the *horizontal width* of the viewport (or the container's `max-width: 600px`). When a desktop viewport is wide but short (e.g., a standard $1366 \times 768$ laptop screen):
* The board is rendered at its maximum width of $568\text{px}$ (height also $568\text{px}$).
* Total height required = $\text{Safe Area } (32\text{px}) + \text{Header } (89\text{px}) + \text{Metadata } (68\text{px}) + \text{Board } (568\text{px}) + \text{Controls } (127\text{px}) = 884\text{px}$.
* The viewport height is only $768\text{px}$, resulting in a **$116\text{px}$ overflow**.
* This forces the browser to show scrollbars, pushing critical action buttons like Undo/Restart/Hint/Levels below the fold.

---

## 3. Viewport Sizing & Puzzle Size Risk Analysis

| Viewport | Height | Total UI Height Budget (w/o Board) | Available Height for Board | Current Width-based Board Height | Vertical Overflow? |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **320x568** (iPhone SE) | $568\text{px}$ | $316\text{px}$ | $252\text{px}$ | $288\text{px}$ | **Yes ($36\text{px}$)** |
| **360x800** | $800\text{px}$ | $316\text{px}$ | $484\text{px}$ | $328\text{px}$ | No |
| **390x844** | $844\text{px}$ | $316\text{px}$ | $528\text{px}$ | $358\text{px}$ | No |
| **430x932** | $932\text{px}$ | $316\text{px}$ | $616\text{px}$ | $398\text{px}$ | No |
| **1366x768** (Laptop) | $768\text{px}$ | $316\text{px}$ | $452\text{px}$ | $568\text{px}$ | **Yes ($116\text{px}$)** |
| **1440x800** | $800\text{px}$ | $316\text{px}$ | $484\text{px}$ | $568\text{px}$ | **Yes ($84\text{px}$)** |
| **1440x900** | $900\text{px}$ | $316\text{px}$ | $584\text{px}$ | $568\text{px}$ | No |
| **1920x1080** | $1080\text{px}$| $316\text{px}$ | $764\text{px}$ | $568\text{px}$ | No |

### Sizing Impact of Puzzle Grids (5x5, 8x8, 10x10)
* **5x5 Grids**: Smaller size has less rows/cols, clues are short (usually 1-2 numbers). Board fits easily, but still overflows on 320x568 and 1366x768.
* **8x8 Grids**: More row/col lines. Cell size must be $\ge 30\text{px}$ to be touch-friendly.
* **10x10 Grids**: Column/row clue rails grow to contain up to 5 numbers in a single line. This decreases the actual cell grid area, making clues/cells cramped. A 10x10 layout must scale down metadata and gaps to preserve cell readability.

---

## 4. The Proposed Sizing Solution: Height-Aware CSS Grid Sizing
We will introduce a CSS-first, height-aware system. The puzzle board container size will be determined by the smaller of the available width or height:

$$\text{Board Size} = \min(\text{Available Width}, \text{Available Height})$$

```css
:root {
  /* Layout Sizing Constants */
  --header-height-normal: 89px;
  --meta-height-normal: 68px;
  --controls-height-normal: 127px;
  --layout-gaps-normal: 32px; /* Top/bottom padding + safe areas */
}

/* Height-Aware Calculations for Active Board Screen */
.game-container {
  --total-ui-height: calc(
    var(--header-height-normal) +
    var(--meta-height-normal) +
    var(--controls-height-normal) +
    var(--layout-gaps-normal)
  );
  /* 100svh is used to ensure iOS Safari navigation bars are fully accounted for */
  --available-board-height: calc(100svh - var(--total-ui-height) - 16px); /* 16px padding cushion */
  
  /* Board width is constrained by either width limits or height limits */
  --board-max-size: min(100%, var(--available-board-height));
}

.nonogram-board {
  width: var(--board-max-size);
  height: var(--board-max-size);
  max-width: 500px; /* Restricts maximum board stretch on wide desktop monitors */
  max-height: 500px;
  margin: 0 auto;
}
```

### Sizing the Cells and Clue Rails
To ensure the clues and grid scale down proportionally together without clipping:
1. In `NonogramBoard.tsx`, we will add `data-puzzle-size={size}` to the board element.
2. We will size the grid container and clue tracks using percentage/fractional layouts so they contract gracefully when the board container shrinks.

---

## 5. Responsive Optimization Modes
When dikey height or horizontal width is restricted, we will apply **Mobile Compact Mode** and **Desktop Height-Aware Mode**.

### A. Mobile Compact Mode (Height $\le 700\text{px}$ or Width $\le 360\text{px}$)
* Hide the tagline `.tagline` visually (using `display: none` or `visibility: hidden` but keeping `aria-label` info on the header for screen readers).
* Decrease `.app-header` bottom margin from `24px` to `12px`.
* Decrease padding inside `.meta-panel` from `10px 14px` to `6px 10px`.
* Decrease vertical gap in `.game-container` from `16px` to `10px`.
* Reduce the spacing inside `.controls-panel` to ensure action buttons are tight but remain touch-friendly ($\ge 44\text{px}$ touch targets).

### B. Desktop Height-Aware Mode (min-width: 768px and height $\le 820\text{px}$)
* Set specific container styles that reduce font sizes and pad regions to let the board fill the screen comfortably.
* Prevent the board from growing so large that it pushes controls below the fold.

---

## 6. Self-Critique of the Viewport-Fit Plan

1. **Are controls scroll-free?** Yes. By basing the board dimensions on `100svh` minus UI height, the bottom buttons are guaranteed to fit on screen.
2. **Will cells become too small on 10x10?** In 10x10 mode on a 320x568 screen, the board size will shrink to $230\text{px}$. With col clues taking ~40px and row clues taking ~40px, the grid cells area will be $190\text{px}$. Individual cell size is $19\text{px}$, which is small but still clickable using pointer precision or keyboard arrow keys. This is a reasonable compromise for extreme 320px screen heights.
3. **Does this break Level Picker?** No. The CSS limits viewport-fit styles only to `.game-container` and its children. The Level Picker remains scrollable and unaffected.
4. **Is JavaScript needed?** No. Pure CSS custom properties and media queries (`@media (max-height: ...), (max-width: ...)`) are sufficient to handle these scaling adjustments.

---

## 7. Verification and Testing Plan

### Automated Verification
* `npm run test` (Ensures Vitest components and logic suites pass).
* Check that there is no horizontal or vertical page scrolling when launching the game.

### Manual Viewport Validation Checklist
Inspect the active board at Level 1 (5x5), Level 9 (8x8), and Level 17 (10x10) on:
* [ ] 320x568 (Compact Mode active, tagline hidden, scroll-free).
* [ ] 390x844 (Fits comfortably, standard ratios).
* [ ] 1366x768 (Fits laptop screen with no page scrollbar).
* [ ] 1920x1080 (Grid centers, remains limited to max-width/max-height).
