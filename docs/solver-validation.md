# Pixel Logic - Nonogram Solver & Puzzle Validator

## 1. Solver Algorithm Design
The solver's goal is to simulate human logical deduction. If a human can solve a puzzle using line-by-line intersection reasoning, the solver should be able to solve it. If the solver needs to make a random guess (branching) to progress, the puzzle is *not* "guess-free".

### Step 1: Generate All Valid Configurations for a Single Line
For a row or column of length $L$ with clues $C = [c_1, c_2, \dots, c_k]$:
* We need to place $k$ segments of sizes $c_i$ in order, with at least one empty cell between them.
* This can be modelled recursively:
  ```typescript
  function generateConfigurations(lineLength: number, clues: number[]): (0 | 1)[][] {
    // Memoized or recursive generator
  }
  ```

### Step 2: Filter Configurations based on Current Grid State
As the player (or solver) places cells:
* Keep a grid of known states: `PlayGrid = ("unknown" | "filled" | "empty")[][]`.
* For a given line index:
  * Fetch current known line states: `["unknown", "filled", "empty", ...]`.
  * Filter the line's pre-generated configurations to keep only those that:
    * Have `1` at indices where the line state is `"filled"`.
    * Have `0` at indices where the line state is `"empty"`.

### Step 3: Deduce Common Cells (Intersection)
Examine all remaining valid configurations:
* If at index $i$, all valid configurations have `1`, then index $i$ *must* be `"filled"`.
* If at index $i$, all valid configurations have `0`, then index $i$ *must* be `"empty"`.
* Update the grid state at index $i$ if it was previously `"unknown"`.

### Step 4: Iterative Propagation (Relaxation)
* Queue all rows and columns.
* For each line in the queue:
  * Filter configurations and find common intersections.
  * If any cells are newly resolved, add all orthogonal lines passing through those cells back into the queue.
* Continue until:
  * The grid is completely solved (all cells are either `"filled"` or `"empty"`, matching the target solution). -> **Success (Solvable & Guess-Free)**.
  * The queue becomes empty but the grid contains `"unknown"` cells. -> **Failure (Requires Guessing / Unsolvable)**.

---

## 2. Validation Flow
Before any level is compiled into the production build:
1. **Size Verification**: Ensure `solution` row count and column counts match the declared `size` (5, 8, or 10).
2. **Clue Symmetry**: Ensure generated row clues and column clues match the solution's configuration.
3. **Solver Check**: Run the deterministic solver starting with an entirely `"unknown"` grid.
   * If it successfully resolves the grid to the target solution, the level is validated as **solvable and guess-free**.
   * If it fails or gets stuck, the level is rejected.
4. **Uniqueness Check**: By checking if the solver can reach the solution without branching, we also guarantee uniqueness because the solver only takes steps that are mathematically forced. Therefore, there is no second configuration that fits the clues.
