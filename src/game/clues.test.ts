import { describe, it, expect } from "vitest";
import { generateCluesForLine, generateRowClues, generateColClues, isLineResolved } from "./clues";
import { CellState, PuzzleCell } from "./types";

describe("Clue Generation Logic", () => {
  it("generates [0] for an empty row", () => {
    expect(generateCluesForLine([0, 0, 0, 0, 0])).toEqual([0]);
  });

  it("generates single segment clues", () => {
    expect(generateCluesForLine([1, 1, 1, 0, 0])).toEqual([3]);
    expect(generateCluesForLine([0, 0, 1, 1, 1])).toEqual([3]);
    expect(generateCluesForLine([0, 1, 1, 0, 0])).toEqual([2]);
  });

  it("generates multi-segment clues with padding gaps", () => {
    expect(generateCluesForLine([1, 0, 1, 1, 0])).toEqual([1, 2]);
    expect(generateCluesForLine([0, 1, 0, 1, 1])).toEqual([1, 2]);
    expect(generateCluesForLine([1, 0, 1, 0, 1])).toEqual([1, 1, 1]);
  });

  it("does not get affected by leading or trailing zeros", () => {
    expect(generateCluesForLine([0, 0, 1, 0, 0, 1, 1, 0])).toEqual([1, 2]);
  });

  it("extracts 2D row clues correctly", () => {
    const solution: PuzzleCell[][] = [
      [0, 1, 0],
      [1, 1, 1],
      [0, 0, 0],
    ];
    expect(generateRowClues(solution)).toEqual([[1], [3], [0]]);
  });

  it("extracts 2D column clues correctly", () => {
    const solution: PuzzleCell[][] = [
      [0, 1, 0],
      [1, 1, 1],
      [0, 0, 0],
    ];
    // col 0: [0, 1, 0] -> [1]
    // col 1: [1, 1, 0] -> [2]
    // col 2: [0, 1, 0] -> [1]
    expect(generateColClues(solution)).toEqual([[1], [2], [1]]);
  });
});

describe("Line Resolved Utility", () => {
  it("identifies matching lines as resolved", () => {
    const states: CellState[] = ["filled", "unknown", "filled", "filled", "empty"];
    const clues = [1, 2];
    expect(isLineResolved(states, clues)).toBe(true);
  });

  it("identifies mismatched lines as unresolved", () => {
    const states: CellState[] = ["filled", "unknown", "filled", "unknown", "empty"];
    const clues = [1, 2];
    expect(isLineResolved(states, clues)).toBe(false);
  });

  it("works with [0] empty clues", () => {
    const states: CellState[] = ["empty", "unknown", "empty", "unknown", "empty"];
    expect(isLineResolved(states, [0])).toBe(true);
  });
});
