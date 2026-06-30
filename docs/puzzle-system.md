# Pixel Logic - Puzzle System Design

## 1. Puzzle Representation
Every puzzle is defined in `game/types.ts` and loaded from static assets.

```typescript
export type PuzzleCell = 0 | 1;

export type Difficulty = "easy" | "medium" | "hard";

export interface PuzzleDefinition {
  id: string;
  packId: string;
  packTitle: string;
  index: number; // 0-indexed in pack
  title: string;
  size: 5 | 8 | 10;
  solution: PuzzleCell[][]; // size x size grid
  difficulty: Difficulty;
}

export type CellState = "unknown" | "filled" | "empty";

export type PlayGrid = CellState[][];
```

Note: The `rowClues` and `columnClues` are *not* stored directly in the puzzle definition to avoid redundancy and prevent human errors in data entry. They are dynamically generated at load time from the `solution` using a pure utility function:
`generateClues(line: PuzzleCell[]): number[]`

---

## 2. Clue Generation Logic
Given a row or column of the solution:
* Iterate through the array.
* Count consecutive `1`s.
* When a `0` or end-of-line is reached, if the current count is greater than 0, push it to the clues list.
* If the row is empty (all `0`s), the clue list is empty `[]` or a single `[0]` (usually represented as an empty space or `0` visually. In Pixel Logic, we display nothing or a very light `0` placeholder if a line is completely empty, though our level design will avoid completely empty lines to keep puzzles engaging).

```typescript
export function generateCluesForLine(line: PuzzleCell[]): number[] {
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
  return clues;
}
```

---

## 3. Clue Completion (Resolved State)
To help the player, clues that are completely satisfied by the player's grid markings will be visualised as "resolved" (reduced opacity, crossed out, or accompanied by a subtle marker).
* A row/column's clue is *resolved* when:
  * The runs of `filled` cells in that row/column match the clues *exactly*.
  * For example, if clues are `[1, 2]`, the row must contain exactly one filled cell segment of length 1 and another of length 2, with no other filled cells.
  * This calculation is performed dynamically:
    ```typescript
    export function isLineResolved(lineStates: CellState[], expectedClues: number[]): boolean {
      // Extract runs of 'filled' states
      const actualClues = generateCluesForLine(
        lineStates.map(cell => (cell === "filled" ? 1 : 0))
      );
      if (actualClues.length !== expectedClues.length) return false;
      return actualClues.every((val, index) => val === expectedClues[index]);
    }
    ```
* Display resolved clues with `opacity: 0.35` and a subtle line-through, which provides immediate feedback without checking whether those cells are *correctly* placed against the true solution (safeguarding the "no automatic error display" rule).
