import { PuzzleCell, CellState } from "./types";

/**
 * Generates the Nonogram clues for a single row or column.
 * A clue is an array of numbers indicating lengths of consecutive filled cells.
 * An all-empty line returns [0].
 */
export function generateCluesForLine(line: (PuzzleCell | number)[]): number[] {
  const clues: number[] = [];
  let count = 0;

  for (const cell of line) {
    if (cell === 1) {
      count++;
    } else {
      if (count > 0) {
        clues.push(count);
        count = 0;
      }
    }
  }

  if (count > 0) {
    clues.push(count);
  }

  return clues.length === 0 ? [0] : clues;
}

/**
 * Generates clues for all rows in a solution grid.
 */
export function generateRowClues(solution: PuzzleCell[][]): number[][] {
  return solution.map(row => generateCluesForLine(row));
}

/**
 * Generates clues for all columns in a solution grid.
 */
export function generateColClues(solution: PuzzleCell[][]): number[][] {
  if (solution.length === 0) return [];
  const colCount = solution[0].length;
  const clues: number[][] = [];

  for (let col = 0; col < colCount; col++) {
    const columnLine = solution.map(row => row[col]);
    clues.push(generateCluesForLine(columnLine));
  }

  return clues;
}

/**
 * Determines whether a user's marked line satisfies the expected clues.
 * Crucially, this ONLY checks the layout of 'filled' cells against the clues.
 * It is used to cross off clues when the segment sizes match.
 */
export function isLineResolved(lineStates: CellState[], expectedClues: number[]): boolean {
  // Map 'filled' states to 1, and everything else (unknown/empty) to 0
  const mappedLine = lineStates.map(state => (state === "filled" ? 1 : 0));
  const actualClues = generateCluesForLine(mappedLine);

  // If the clues mismatch, it's not resolved
  if (actualClues.length !== expectedClues.length) return false;

  // Special case: if the expected clues is [0], check if actual is also [0]
  if (expectedClues.length === 1 && expectedClues[0] === 0) {
    return actualClues[0] === 0;
  }

  return actualClues.every((val, idx) => val === expectedClues[idx]);
}
