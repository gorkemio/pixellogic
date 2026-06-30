import { PlayGrid, PuzzleCell, CellState } from "./types";
import { generateRowClues, generateColClues } from "./clues";
import { solvePuzzle } from "./solver";

export interface HintResult {
  row: number;
  col: number;
  suggestedState: CellState;
}

/**
 * Returns a logical hint for the player.
 * 1. Tries to run the solver starting from the current grid.
 *    If any cells are resolved, suggests one of them.
 * 2. If the solver is stuck or there is a contradiction, finds the first mistake
 *    (a cell marked filled/empty opposite of solution) and suggests correction.
 * 3. Fallback: finds the first unknown cell and reveals its correct state.
 */
export function getHint(grid: PlayGrid, solution: PuzzleCell[][]): HintResult | null {
  const size = grid.length;
  const rowClues = generateRowClues(solution);
  const colClues = generateColClues(solution);

  // 1. Solve from the current state to find deterministic next steps
  const result = solvePuzzle(size, rowClues, colClues, grid);
  
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (grid[r][c] === "unknown" && result.grid[r][c] !== "unknown") {
        return {
          row: r,
          col: c,
          suggestedState: result.grid[r][c],
        };
      }
    }
  }

  // 2. If no forward logic is possible, check for errors to guide correction
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const playerState = grid[r][c];
      const correctVal = solution[r][c];
      
      if (playerState === "filled" && correctVal === 0) {
        return {
          row: r,
          col: c,
          suggestedState: "empty",
        };
      }
      if (playerState === "empty" && correctVal === 1) {
        return {
          row: r,
          col: c,
          suggestedState: "filled",
        };
      }
    }
  }

  // 3. Fallback: Suggest the first unknown cell's correct solution state
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (grid[r][c] === "unknown") {
        return {
          row: r,
          col: c,
          suggestedState: solution[r][c] === 1 ? "filled" : "empty",
        };
      }
    }
  }

  return null;
}
