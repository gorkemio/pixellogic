# Pixel Logic - Game Design Document

## 1. Core Mechanics
Pixel Logic is a classic nonogram. The board consists of a grid (5x5, 8x8, or 10x10) with row clues on the left and column clues on the top.
Each number in a clue represents a consecutive run of filled cells in that row or column.
Multiple numbers represent multiple runs, separated by at least one empty (marked) cell.

### Cell States
Each cell in the grid has three possible states:
1. **Unknown** (Default): Rendered in a dark neutral shade.
2. **Filled**: The player believes this pixel is part of the image. Rendered in a soft, premium accent color (e.g., muted amber or cyan).
3. **Marked Empty**: The player is certain this pixel should remain empty. Rendered with a high-contrast but unobtrusive `×` or dot mark.

### State Transition Rules
Using tools (Fill / Mark):
* When **Fill Tool** is active:
  * Click/Tap on `Unknown` -> `Filled`
  * Click/Tap on `Filled` -> `Unknown` (Toggles back)
  * Click/Tap on `Marked Empty` -> `Filled` (Overrides mark)
* When **Mark Tool** is active:
  * Click/Tap on `Unknown` -> `Marked Empty`
  * Click/Tap on `Marked Empty` -> `Unknown` (Toggles back)
  * Click/Tap on `Filled` -> `Marked Empty` (Overrides fill)

---

## 2. Interaction Model

### Pointer (Mouse & Touch) Interactions
To support fluid gameplay on both desktop and mobile, we implement a robust Pointer Capture interaction system:
* **Tap/Click**: Toggles a single cell state using the active tool.
* **Drag/Swipe**:
  * Toggles multiple cells along the path.
  * *Drag Constraint*: To prevent accidental edits, the state applied to the first cell during a drag is locked as the "active draw state" for that entire drag gesture.
  * Cells already in the target state are left unchanged. No repeated toggling of a cell during a single drag.
  * Dragging is locked to the primary pointer axis (horizontal or vertical) if desired, or free-form but restricted to cells that haven't been visited yet during this gesture. We will implement a free-form path marking that tracks visited cells in a set to avoid toggle loops.
  * If the drag leaves the board, the gesture terminates cleanly without corrupting the state.

### Keyboard Controls
Full keyboard accessibility:
* **Arrow Keys**: Move the focus ring across the grid.
* **Space / Enter**: Apply the active tool to the focused cell.
* **F Key**: Select the **Fill Tool**.
* **M Key**: Select the **Mark Tool**.
* **Ctrl/Cmd + Z**: Undo the last move.
* **Escape**: Close modals or deselect active dialogs.

---

## 3. Secondary Features
* **Undo System**: A history stack storing grid states. Drawing/marking across multiple cells in a single drag counts as *one* action on the undo stack.
* **Restart System**: Resets the active puzzle to all `Unknown`. Prompts with a confirmation modal first if any cell has been modified.
* **Hint System**: Evaluates the board using the Solver. It highlights (with a gentle pulse outline) a single deterministic cell that can be reasoned about next based on current clues, or highlights a clue that has unresolved logic. We will implement a cell-based hint that points out one cell that *should* be filled/marked according to the solver, without auto-filling it.
* **Level Picker**: A screen showing Level Packs, titles, sizes, completed status, and best move counts.
* **Theme System**: Dark-mode-first aesthetic with a working toggle to a balanced Light-mode aesthetic.
