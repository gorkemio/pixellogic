import { GameProgress, PlayGrid } from "./types";

const PROGRESS_KEY = "pixel-logic:progress:v1";
const ACTIVE_GRID_KEY = "pixel-logic:active-puzzle:v1";

const DEFAULT_PROGRESS: GameProgress = {
  completedPuzzles: {},
  lastActivePuzzleId: null,
  preferences: {
    theme: "dark",
    soundEnabled: false,
  },
};

/**
 * Safely loads the game progress from local storage.
 * In case of corruption, it normalizes state and returns the defaults.
 */
export function loadGameProgress(): GameProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return DEFAULT_PROGRESS;

    // Schema validation and normalization
    const progress: GameProgress = {
      completedPuzzles: parsed.completedPuzzles && typeof parsed.completedPuzzles === "object"
        ? parsed.completedPuzzles
        : {},
      lastActivePuzzleId: typeof parsed.lastActivePuzzleId === "string"
        ? parsed.lastActivePuzzleId
        : null,
      preferences: {
        theme: parsed.preferences?.theme === "light" ? "light" : "dark",
        soundEnabled: parsed.preferences?.soundEnabled === true,
      },
    };

    return progress;
  } catch (error) {
    console.error("Failed to parse LocalStorage game progress, falling back to defaults.", error);
    return DEFAULT_PROGRESS;
  }
}

/**
 * Saves game progress to LocalStorage.
 */
export function saveGameProgress(progress: GameProgress): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch (error) {
    console.error("Failed to write game progress to LocalStorage.", error);
  }
}

interface ActivePuzzleState {
  puzzleId: string;
  grid: PlayGrid;
  moves: number;
  hintsUsed: number;
  undoHistory: PlayGrid[];
}

/**
 * Safely loads the currently active suspended puzzle board state.
 */
export function loadActivePuzzleState(): ActivePuzzleState | null {
  try {
    const raw = localStorage.getItem(ACTIVE_GRID_KEY);
    if (!raw) return null;
    
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed === "object" &&
      typeof parsed.puzzleId === "string" &&
      Array.isArray(parsed.grid)
    ) {
      return parsed as ActivePuzzleState;
    }
    return null;
  } catch (error) {
    console.error("Failed to load suspended active puzzle state.", error);
    return null;
  }
}

/**
 * Saves the active suspended puzzle board state.
 */
export function saveActivePuzzleState(state: ActivePuzzleState | null): void {
  try {
    if (state === null) {
      localStorage.removeItem(ACTIVE_GRID_KEY);
    } else {
      localStorage.setItem(ACTIVE_GRID_KEY, JSON.stringify(state));
    }
  } catch (error) {
    console.error("Failed to save suspended active puzzle state.", error);
  }
}
