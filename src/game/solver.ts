import { PlayGrid, PuzzleCell } from "./types";
import { generateRowClues, generateColClues } from "./clues";

const configCache = new Map<string, number[][]>();

/**
 * Generates all possible 0/1 combinations of a given length that satisfy the clues.
 */
export function generateLineConfigs(length: number, clues: number[]): number[][] {
  const key = `${length}:${clues.join(",")}`;
  if (configCache.has(key)) {
    return configCache.get(key)!;
  }

  // If clues is [0] or empty, the only config is all empty
  if (clues.length === 0 || (clues.length === 1 && clues[0] === 0)) {
    const config = [Array(length).fill(0)];
    configCache.set(key, config);
    return config;
  }

  const results: number[][] = [];

  function backtrack(clueIdx: number, startIdx: number, current: number[]) {
    if (clueIdx === clues.length) {
      const config = [...current];
      while (config.length < length) {
        config.push(0);
      }
      results.push(config);
      return;
    }

    const clueSize = clues[clueIdx];
    const remainingCluesSum = clues.slice(clueIdx + 1).reduce((a, b) => a + b, 0);
    const remainingGapsCount = clues.length - 1 - clueIdx;
    const minRequiredSpace = remainingCluesSum + remainingGapsCount;
    const maxStart = length - minRequiredSpace - clueSize;

    for (let s = startIdx; s <= maxStart; s++) {
      const nextConfig = [...current];
      while (nextConfig.length < s) {
        nextConfig.push(0);
      }
      for (let i = 0; i < clueSize; i++) {
        nextConfig.push(1);
      }
      // If it's not the last clue, we must leave at least one empty space (0)
      if (clueIdx < clues.length - 1) {
        nextConfig.push(0);
      }
      backtrack(clueIdx + 1, nextConfig.length, nextConfig);
    }
  }

  backtrack(0, 0, []);
  configCache.set(key, results);
  return results;
}

interface SolverResult {
  grid: PlayGrid;
  solved: boolean;
  stepsCount: number;
}

/**
 * Deterministic Nonogram Solver.
 * Returns the final grid and whether it was successfully resolved without guessing.
 */
export function solvePuzzle(
  size: number,
  rowClues: number[][],
  colClues: number[][],
  startGrid?: PlayGrid
): SolverResult {
  // Initialize grid to startGrid copy or all unknown
  const grid: PlayGrid = startGrid
    ? startGrid.map(row => [...row])
    : Array.from({ length: size }, () => Array(size).fill("unknown"));

  let changed = true;
  let stepsCount = 0;

  // Cache line configurations for this puzzle's rows and columns
  const rowConfigs = rowClues.map(clues => generateLineConfigs(size, clues));
  const colConfigs = colClues.map(clues => generateLineConfigs(size, clues));

  while (changed) {
    changed = false;
    stepsCount++;

    // 1. Check Rows
    for (let r = 0; r < size; r++) {
      const currentLine = grid[r];
      // Filter configurations matching the current known cell states
      const matchingConfigs = rowConfigs[r].filter(config => {
        for (let c = 0; c < size; c++) {
          if (currentLine[c] === "filled" && config[c] !== 1) return false;
          if (currentLine[c] === "empty" && config[c] !== 0) return false;
        }
        return true;
      });

      if (matchingConfigs.length === 0) {
        // Contradictory state, return immediately
        return { grid, solved: false, stepsCount };
      }

      // Find common cell states across all matching configs
      for (let c = 0; c < size; c++) {
        if (currentLine[c] === "unknown") {
          const firstVal = matchingConfigs[0][c];
          const allSame = matchingConfigs.every(config => config[c] === firstVal);
          if (allSame) {
            grid[r][c] = firstVal === 1 ? "filled" : "empty";
            changed = true;
          }
        }
      }
    }

    // 2. Check Columns
    for (let c = 0; c < size; c++) {
      const colConfigsForC = colConfigs[c];

      // Filter matching configs
      const matchingConfigs = colConfigsForC.filter(config => {
        for (let r = 0; r < size; r++) {
          if (grid[r][c] === "filled" && config[r] !== 1) return false;
          if (grid[r][c] === "empty" && config[r] !== 0) return false;
        }
        return true;
      });

      if (matchingConfigs.length === 0) {
        return { grid, solved: false, stepsCount };
      }

      for (let r = 0; r < size; r++) {
        if (grid[r][c] === "unknown") {
          const firstVal = matchingConfigs[0][r];
          const allSame = matchingConfigs.every(config => config[r] === firstVal);
          if (allSame) {
            grid[r][c] = firstVal === 1 ? "filled" : "empty";
            changed = true;
          }
        }
      }
    }

    // Escape hatch to prevent infinite loop (should not occur since size is finite)
    if (stepsCount > 100) {
      break;
    }
  }

  // Check if grid has any unknown cells left
  const hasUnknown = grid.some(row => row.includes("unknown"));

  return {
    grid,
    solved: !hasUnknown,
    stepsCount,
  };
}

/**
 * Validates that a solution grid is solvable and unique.
 */
export function validatePuzzleSolvability(
  size: number,
  solution: PuzzleCell[][]
): boolean {
  const rowClues = generateRowClues(solution);
  const colClues = generateColClues(solution);

  const result = solvePuzzle(size, rowClues, colClues);
  if (!result.solved) return false;

  // Verify it matches the solution grid exactly
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const expected = solution[r][c] === 1 ? "filled" : "empty";
      if (result.grid[r][c] !== expected) {
        return false;
      }
    }
  }

  return true;
}
