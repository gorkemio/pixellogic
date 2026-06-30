import { useState, useCallback, useEffect } from "react";
import { PlayGrid } from "../game/types";

interface UseKeyboardGridProps {
  grid: PlayGrid;
  activeTool: "fill" | "mark";
  completed: boolean;
  saveUndoSnapshot: (gridSnapshot: PlayGrid) => void;
  updateGrid: (newGrid: PlayGrid, incrementMove?: boolean) => void;
  setActiveTool: (tool: "fill" | "mark") => void;
  undo: () => void;
}

export function useKeyboardGrid({
  grid,
  activeTool,
  completed,
  saveUndoSnapshot,
  updateGrid,
  setActiveTool,
  undo,
}: UseKeyboardGridProps) {
  const [focusedCell, setFocusedCell] = useState<{ row: number; col: number }>({
    row: 0,
    col: 0,
  });

  const size = grid.length;

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (completed || size === 0) return;

      const { row, col } = focusedCell;
      let nextRow = row;
      let nextCol = col;

      switch (e.key) {
        case "ArrowUp":
          nextRow = Math.max(0, row - 1);
          e.preventDefault();
          break;
        case "ArrowDown":
          nextRow = Math.min(size - 1, row + 1);
          e.preventDefault();
          break;
        case "ArrowLeft":
          nextCol = Math.max(0, col - 1);
          e.preventDefault();
          break;
        case "ArrowRight":
          nextCol = Math.min(size - 1, col + 1);
          e.preventDefault();
          break;
        case " ":
        case "Enter": {
          // Toggle active focused cell
          e.preventDefault();
          saveUndoSnapshot(grid);
          
          const newGrid = grid.map(r => [...r]);
          const currentState = grid[row][col];
          
          if (activeTool === "fill") {
            newGrid[row][col] = currentState === "filled" ? "unknown" : "filled";
          } else {
            newGrid[row][col] = currentState === "empty" ? "unknown" : "empty";
          }
          
          updateGrid(newGrid, true);
          break;
        }
        default:
          return; // Allow key bubbles
      }

      if (nextRow !== row || nextCol !== col) {
        setFocusedCell({ row: nextRow, col: nextCol });
        
        // Focus the new DOM cell element programmatically
        const element = document.querySelector(
          `[data-row="${nextRow}"][data-col="${nextCol}"]`
        ) as HTMLElement;
        if (element) {
          element.focus();
        }
      }
    },
    [focusedCell, grid, size, activeTool, completed, saveUndoSnapshot, updateGrid]
  );

  // Global key bindings for shortcuts: F (fill), M (mark), and Cmd/Ctrl + Z (undo)
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is inside form inputs
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        return;
      }

      // Undo: Ctrl/Cmd + Z
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        undo();
      }

      // Tool toggles
      if (e.key.toLowerCase() === "f") {
        setActiveTool("fill");
      }
      if (e.key.toLowerCase() === "m") {
        setActiveTool("mark");
      }
    };

    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => {
      window.removeEventListener("keydown", handleGlobalKeyDown);
    };
  }, [undo, setActiveTool]);

  return {
    focusedCell,
    setFocusedCell,
    handleKeyDown,
  };
}
