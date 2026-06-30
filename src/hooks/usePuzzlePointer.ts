import React, { useRef } from "react";
import { PlayGrid, CellState } from "../game/types";

interface UsePuzzlePointerProps {
  grid: PlayGrid;
  activeTool: "fill" | "mark";
  completed: boolean;
  saveUndoSnapshot: (gridSnapshot: PlayGrid) => void;
  updateGrid: (newGrid: PlayGrid, incrementMove?: boolean) => void;
}

export function usePuzzlePointer({
  grid,
  activeTool,
  completed,
  saveUndoSnapshot,
  updateGrid,
}: UsePuzzlePointerProps) {
  const isDragging = useRef(false);
  const targetState = useRef<CellState>("unknown");
  const visitedCells = useRef<Set<string>>(new Set());
  const initialGridSnapshot = useRef<PlayGrid | null>(null);

  const getCellCoordsFromEvent = (e: React.PointerEvent<HTMLDivElement> | PointerEvent) => {
    let element: Element | null = null;
    if (typeof document.elementFromPoint === "function") {
      element = document.elementFromPoint(e.clientX, e.clientY);
    }
    if (!element && e.target) {
      element = e.target as Element;
    }
    if (!element) return null;

    // Search up parent chain if nested, up to grid cell
    const cellElement = element.closest("[data-row][data-col]");
    if (!cellElement) return null;

    const row = parseInt(cellElement.getAttribute("data-row") || "", 10);
    const col = parseInt(cellElement.getAttribute("data-col") || "", 10);

    if (isNaN(row) || isNaN(col)) return null;
    return { row, col };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (completed) return;
    
    // Only handle primary button clicks (left mouse button or touch)
    if (e.button !== undefined && e.button !== 0) return;

    const coords = getCellCoordsFromEvent(e);
    if (!coords) return;

    const { row, col } = coords;
    
    // Set target state based on clicked cell and active tool
    const currentState = grid[row][col];
    
    if (activeTool === "fill") {
      targetState.current = currentState === "filled" ? "unknown" : "filled";
    } else {
      targetState.current = currentState === "empty" ? "unknown" : "empty";
    }

    // Save history snapshot before making changes
    saveUndoSnapshot(grid);
    initialGridSnapshot.current = grid;
    
    isDragging.current = true;
    visitedCells.current = new Set([`${row},${col}`]);

    // Apply first toggle
    const newGrid = grid.map(r => [...r]);
    newGrid[row][col] = targetState.current;
    
    // First cell update increments the move count
    updateGrid(newGrid, true);

    // Capture pointer events on the target element to track dragging outside bounds
    const target = e.currentTarget;
    try {
      target.setPointerCapture(e.pointerId);
    } catch {
      // Safe fallback for environments like jsdom without pointer capture
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;

    const coords = getCellCoordsFromEvent(e);
    if (!coords) return;

    const { row, col } = coords;
    const key = `${row},${col}`;

    if (visitedCells.current.has(key)) return;

    // Check bounds safety
    if (row < 0 || row >= grid.length || col < 0 || col >= grid[0].length) return;

    visitedCells.current.add(key);

    const newGrid = grid.map(r => [...r]);
    newGrid[row][col] = targetState.current;

    // Drag-through updates apply changes but do NOT increment move counts
    updateGrid(newGrid, false);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;

    isDragging.current = false;
    visitedCells.current.clear();
    initialGridSnapshot.current = null;

    // Release pointer capture
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignored if element not captured
    }
  };

  return {
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
  };
}
