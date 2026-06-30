import { useState, useEffect, useCallback } from "react";
import { PuzzleDefinition, PlayGrid, GameProgress, PuzzleProgress } from "../game/types";
import { PUZZLES } from "../game/puzzles";
import { loadGameProgress, saveGameProgress, loadActivePuzzleState, saveActivePuzzleState } from "../game/storage";
import { checkPuzzleCompletion } from "../game/completion";
import { getHint, HintResult } from "../game/hints";
import { audioEngine } from "../audio/audioEngine";
import { useGameAudio } from "./useGameAudio";

interface HistoryEntry {
  grid: PlayGrid;
  moves: number;
}

export function usePixelLogicGame() {
  const audio = useGameAudio();

  // 1. Progress & Preference states
  const [progress, setProgress] = useState<GameProgress>(() => loadGameProgress());
  
  // Theme state synchronizer
  const [theme, setTheme] = useState<"dark" | "light">(
    () => loadGameProgress().preferences.theme
  );

  // Sound preference state
  const [soundEnabled, setSoundEnabled] = useState<boolean>(
    () => loadGameProgress().preferences.soundEnabled
  );

  // Sync preference with singleton audioEngine on mount
  useEffect(() => {
    audioEngine.setEnabled(soundEnabled);
  }, [soundEnabled]);

  // View state: 'picker' or 'game'
  const [currentView, setCurrentView] = useState<"picker" | "game">("picker");

  // 2. Active game states
  const [activePuzzle, setActivePuzzle] = useState<PuzzleDefinition | null>(null);
  const [grid, setGrid] = useState<PlayGrid>([]);
  const [undoHistory, setUndoHistory] = useState<HistoryEntry[]>([]);
  const [activeTool, setActiveTool] = useState<"fill" | "mark">("fill");
  
  const [moves, setMoves] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [activeHint, setActiveHint] = useState<HintResult | null>(null);

  // Load suspended puzzle or last active puzzle on mount
  useEffect(() => {
    const suspended = loadActivePuzzleState();
    if (suspended) {
      const puzzle = PUZZLES.find(p => p.id === suspended.puzzleId);
      if (puzzle) {
        setActivePuzzle(puzzle);
        setGrid(suspended.grid);
        setMoves(suspended.moves);
        setHintsUsed(suspended.hintsUsed);
        
        // Map suspended history back to HistoryEntry (since old state might just store grids)
        const mappedHistory: HistoryEntry[] = suspended.undoHistory.map((g, idx) => ({
          grid: g,
          moves: Math.max(0, suspended.moves - (suspended.undoHistory.length - idx)),
        }));
        setUndoHistory(mappedHistory);
        setCurrentView("game");
        return;
      }
    }

    // Default: If there's a last active puzzle, load it (but fresh)
    const prog = loadGameProgress();
    if (prog.lastActivePuzzleId) {
      const puzzle = PUZZLES.find(p => p.id === prog.lastActivePuzzleId);
      if (puzzle) {
        setActivePuzzle(puzzle);
        // We stay on the level picker view by default.
      }
    }
  }, []);

  // Theme effect application
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "light") {
      root.classList.add("light-theme");
    } else {
      root.classList.remove("light-theme");
    }
  }, [theme]);

  // Persist active puzzle suspend state whenever cells change
  useEffect(() => {
    if (activePuzzle && grid.length > 0 && !completed) {
      saveActivePuzzleState({
        puzzleId: activePuzzle.id,
        grid,
        moves,
        hintsUsed,
        undoHistory: undoHistory.map(entry => entry.grid),
      });
    }
  }, [grid, activePuzzle, moves, hintsUsed, undoHistory, completed]);

  // 3. Methods

  // Theme toggle helper
  const toggleTheme = useCallback(() => {
    setTheme(prev => {
      const next = prev === "dark" ? "light" : "dark";
      setProgress(curr => {
        const updated: GameProgress = {
          ...curr,
          preferences: { ...curr.preferences, theme: next },
        };
        saveGameProgress(updated);
        return updated;
      });
      return next;
    });
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabled(prev => {
      const next = !prev;
      audioEngine.setEnabled(next);
      setProgress(curr => {
        const updated: GameProgress = {
          ...curr,
          preferences: { ...curr.preferences, soundEnabled: next },
        };
        saveGameProgress(updated);
        return updated;
      });
      return next;
    });
  }, []);

  // Select level from picker
  const selectLevel = useCallback((puzzle: PuzzleDefinition) => {
    setActivePuzzle(puzzle);
    const initialGrid: PlayGrid = Array.from({ length: puzzle.size }, () =>
      Array(puzzle.size).fill("unknown")
    );
    setGrid(initialGrid);
    setUndoHistory([]);
    setMoves(0);
    setHintsUsed(0);
    setCompleted(false);
    setActiveHint(null);
    setCurrentView("game");

    // Update last active puzzle
    setProgress(curr => {
      const updated: GameProgress = {
        ...curr,
        lastActivePuzzleId: puzzle.id,
      };
      saveGameProgress(updated);
      return updated;
    });
  }, []);

  // Go to next puzzle in order
  const nextPuzzle = useCallback(() => {
    if (!activePuzzle) return;
    const currIndex = PUZZLES.findIndex(p => p.id === activePuzzle.id);
    const nextIndex = currIndex + 1;
    if (nextIndex < PUZZLES.length) {
      audio.playNext();
      selectLevel(PUZZLES[nextIndex]);
    } else {
      setCurrentView("picker");
    }
  }, [activePuzzle, selectLevel, audio]);

  // Record a history entry snapshot before applying modification
  const saveUndoSnapshot = useCallback((gridSnapshot: PlayGrid) => {
    setUndoHistory(prev => [...prev, { grid: gridSnapshot, moves }]);
  }, [moves]);

  // Apply cell updates from interactions
  const updateGrid = useCallback((newGrid: PlayGrid, incrementMove = true) => {
    // Play throttled sound by comparing changes
    let changedToFilled = false;
    let changedToEmpty = false;
    for (let r = 0; r < newGrid.length; r++) {
      if (grid[r] && newGrid[r]) {
        for (let c = 0; c < newGrid[0].length; c++) {
          if (newGrid[r][c] !== grid[r][c]) {
            if (newGrid[r][c] === "filled") changedToFilled = true;
            else if (newGrid[r][c] === "empty") changedToEmpty = true;
          }
        }
      }
    }
    if (changedToFilled) audio.playFill();
    else if (changedToEmpty) audio.playMark();

    setGrid(newGrid);
    if (incrementMove) {
      setMoves(prev => prev + 1);
    }
    setActiveHint(null); // Clear active hint highlight on move

    // Check completion
    if (activePuzzle) {
      const isComplete = checkPuzzleCompletion(newGrid, activePuzzle.solution);
      if (isComplete) {
        setCompleted(true);
        saveActivePuzzleState(null); // Clear suspension
        audio.playCompletion();

        // Save progress statistics
        setProgress(curr => {
          const prevRecord = curr.completedPuzzles[activePuzzle.id];
          const newMovesCount = moves + (incrementMove ? 1 : 0);
          const best = prevRecord?.bestMoves === null || prevRecord?.bestMoves === undefined
            ? newMovesCount
            : Math.min(prevRecord.bestMoves, newMovesCount);

          const updatedProgress: PuzzleProgress = {
            completed: true,
            bestMoves: best,
            hintsUsed: (prevRecord?.hintsUsed || 0) + hintsUsed,
          };

          const updated = {
            ...curr,
            completedPuzzles: {
              ...curr.completedPuzzles,
              [activePuzzle.id]: updatedProgress,
            },
          };
          saveGameProgress(updated);
          return updated;
        });
      }
    }
  }, [activePuzzle, moves, hintsUsed, grid, audio]);

  // Undo last action
  const undo = useCallback(() => {
    if (undoHistory.length === 0) return;
    const previous = undoHistory[undoHistory.length - 1];
    setUndoHistory(prev => prev.slice(0, -1));
    setGrid(previous.grid);
    setMoves(previous.moves);
    setActiveHint(null);
    audio.playUndo();
  }, [undoHistory, audio]);

  // Restart puzzle
  const restart = useCallback(() => {
    if (!activePuzzle) return;
    const initialGrid: PlayGrid = Array.from({ length: activePuzzle.size }, () =>
      Array(activePuzzle.size).fill("unknown")
    );
    setGrid(initialGrid);
    setUndoHistory([]);
    setMoves(0);
    setHintsUsed(0);
    setCompleted(false);
    setActiveHint(null);
    saveActivePuzzleState({
      puzzleId: activePuzzle.id,
      grid: initialGrid,
      moves: 0,
      hintsUsed: 0,
      undoHistory: [],
    });
    audio.playRestart();
  }, [activePuzzle, audio]);

  // Use a hint
  const triggerHint = useCallback(() => {
    if (!activePuzzle || completed) return;
    const hint = getHint(grid, activePuzzle.solution);
    if (hint) {
      setActiveHint(hint);
      setHintsUsed(prev => prev + 1);
      audio.playHint();
    }
  }, [grid, activePuzzle, completed, audio]);

  return {
    progress,
    theme,
    currentView,
    activePuzzle,
    grid,
    undoHistory,
    activeTool,
    moves,
    hintsUsed,
    completed,
    activeHint,
    soundEnabled,
    toggleTheme,
    toggleSound,
    setCurrentView,
    selectLevel,
    nextPuzzle,
    setActiveTool,
    saveUndoSnapshot,
    updateGrid,
    undo,
    restart,
    triggerHint,
  };
}
