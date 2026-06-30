# Pixel Logic - Visual & Responsive Verification Checklist

To maintain a premium, editorial puzzle book aesthetic that is perfectly functional across mobile, tablet, and desktop viewports, verify the following points.

## 1. Target Viewports & Aspect Ratios
* **iPhone SE / Small Mobile** (320x568): Ensure board scales down, clue font size drops slightly to avoid wrapping, and headers don't overlap.
* **Standard Mobile** (390x844, 412x915): Grid cells must be touch-friendly (minimum 32x32px visually, inside minimum touch boundaries).
* **Tablets** (768x1024, 1366x768): Grid should center nicely without stretching to full-width and losing square aspect ratio.
* **Desktop / Wide Viewports** (1440x900, 1920x1080): Layout remains centered. Board limits maximum width to remain comfortable.

---

## 2. Component Layout & Visual Alignment
* [ ] **Header**: Title and subtitle match vertical alignment. Buttons (Theme, Help) are padded. No clipping.
* [ ] **Clue Columns/Rows**: Upper clues (column) align exactly with grid columns. Left clues (row) align vertically with grid rows. Clues never spill outside their container.
* [ ] **Grid Square Preservation**: Cells maintain a 1:1 aspect ratio under any window scaling.
* [ ] **Contrast Check (WCAG AA)**:
  * Dark theme: Background (near black), filled cells (soft amber/cyan), text (off-white/neutral light).
  * Light theme: Background (neutral off-white), filled cells (soft slate/amber), text (charcoal dark).
  * Marked empty (`×`): Visible but low-weight.

---

## 3. Interaction & States
* [ ] **Active Keyboard Cell**: Clear focus border (`outline` or `box-shadow`) surrounding only the currently focused cell.
* [ ] **Drag Preview**: Hovering or dragging over cells shows a semi-transparent preview of the active tool's state.
* [ ] **Resolved Clues**: When a line's clues are satisfied, they dim (e.g., `opacity: 0.35`) and display a subtle line-through.
* [ ] **Hint Pulse**: Triggers a gentle Violet or Gold breathing pulse animation on the recommended cell or clue.
* [ ] **Completion Modal**:
  * Smooth fade-in.
  * Displays the completed monochrome pixel silhouette in a neat preview window.
  * "Next Level" and "Level Picker" buttons are aligned.
  * No page scroll visible in background when modal is active.
