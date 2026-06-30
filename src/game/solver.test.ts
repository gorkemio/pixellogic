import { describe, it, expect } from "vitest";
import { generateLineConfigs, solvePuzzle, validatePuzzleSolvability } from "./solver";
import { PUZZLES } from "./puzzles";
import { generateRowClues, generateColClues } from "./clues";
import { PuzzleCell } from "./types";

describe("Solver Configuration Generation", () => {
  it("generates correct combinations for length 5", () => {
    // length 5, clues [2, 1]
    // possible configs:
    // [1, 1, 0, 1, 0]
    // [1, 1, 0, 0, 1]
    // [0, 1, 1, 0, 1]
    const configs = generateLineConfigs(5, [2, 1]);
    expect(configs).toHaveLength(3);
    expect(configs).toContainEqual([1, 1, 0, 1, 0]);
    expect(configs).toContainEqual([1, 1, 0, 0, 1]);
    expect(configs).toContainEqual([0, 1, 1, 0, 1]);
  });

  it("handles empty clues", () => {
    const configs = generateLineConfigs(5, [0]);
    expect(configs).toHaveLength(1);
    expect(configs[0]).toEqual([0, 0, 0, 0, 0]);
  });
});

describe("Deterministic Nonogram Solver", () => {
  it("solves a simple mock 3x3 puzzle", () => {
    const solution: PuzzleCell[][] = [
      [1, 0, 1],
      [0, 1, 0],
      [1, 0, 1],
    ];
    // row clues: [1, 1], [1], [1, 1]
    // col clues: [1, 1], [1], [1, 1]
    const rowClues = generateRowClues(solution);
    const colClues = generateColClues(solution);

    const result = solvePuzzle(3, rowClues, colClues);
    expect(result.solved).toBe(true);
    expect(result.grid[0][0]).toBe("filled");
    expect(result.grid[0][1]).toBe("empty");
    expect(result.grid[1][1]).toBe("filled");
  });

  it("fails to solve a completely ambiguous 2x2 grid", () => {
    // A checkerboard of 2x2 has 2 possible solutions for clues row: [1], [1] col: [1], [1]
    // The solver should NOT solve it because it requires guessing.
    const rowClues = [[1], [1]];
    const colClues = [[1], [1]];
    const result = solvePuzzle(2, rowClues, colClues);
    expect(result.solved).toBe(false);
    expect(result.grid[0][0]).toBe("unknown");
  });
});

describe("Production Level Solvability & Guess-free Validation", () => {
  PUZZLES.forEach(puzzle => {
    it(`validates that level ${puzzle.id} ("${puzzle.title}" - ${puzzle.size}x${puzzle.size}) is solvable and guess-free`, () => {
      const isValid = validatePuzzleSolvability(puzzle.size, puzzle.solution);
      expect(isValid).toBe(true);
    });
  });
});
