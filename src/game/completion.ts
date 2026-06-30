import { PlayGrid, PuzzleCell } from "./types";

/**
 * Checks if the player has successfully solved the puzzle.
 * The puzzle is complete when:
 * 1. All cells that should be filled are indeed "filled".
 * 2. No cells that should be empty are "filled" (they can be "empty" or "unknown").
 */
export function checkPuzzleCompletion(grid: PlayGrid, solution: PuzzleCell[][]): boolean {
  const size = grid.length;
  if (grid.length !== solution.length) return false;

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const expected = solution[r][c]; // 0 or 1
      const actual = grid[r][c]; // "unknown" | "filled" | "empty"

      if (expected === 1 && actual !== "filled") {
        return false;
      }
      if (expected === 0 && actual === "filled") {
        return false;
      }
    }
  }

  return true;
}
