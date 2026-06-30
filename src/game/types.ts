export type PuzzleCell = 0 | 1;

export type Difficulty = "easy" | "medium" | "hard";

export interface PuzzleDefinition {
  id: string;
  packId: string;
  packTitle: string;
  index: number;
  title: string;
  size: 5 | 8 | 10;
  solution: PuzzleCell[][];
  difficulty: Difficulty;
}

export type CellState = "unknown" | "filled" | "empty";

export type PlayGrid = CellState[][];

export interface GridPosition {
  row: number;
  col: number;
}

export interface PuzzleProgress {
  completed: boolean;
  bestMoves: number | null;
  hintsUsed: number;
}

export interface UserPreferences {
  theme: "dark" | "light";
  soundEnabled: boolean;
}

export interface GameProgress {
  completedPuzzles: Record<string, PuzzleProgress>; // puzzleId -> progress
  lastActivePuzzleId: string | null;
  preferences: UserPreferences;
}
