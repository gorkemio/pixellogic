import { useMemo } from "react";
import { PuzzleDefinition, PlayGrid } from "../game/types";
import { generateRowClues, generateColClues, isLineResolved } from "../game/clues";
import { usePuzzlePointer } from "../hooks/usePuzzlePointer";
import { useKeyboardGrid } from "../hooks/useKeyboardGrid";

interface NonogramBoardProps {
  puzzle: PuzzleDefinition;
  grid: PlayGrid;
  activeTool: "fill" | "mark";
  completed: boolean;
  saveUndoSnapshot: (gridSnapshot: PlayGrid) => void;
  updateGrid: (newGrid: PlayGrid, incrementMove?: boolean) => void;
  setActiveTool: (tool: "fill" | "mark") => void;
  undo: () => void;
  activeHint: { row: number; col: number } | null;
}

export function NonogramBoard({
  puzzle,
  grid,
  activeTool,
  completed,
  saveUndoSnapshot,
  updateGrid,
  setActiveTool,
  undo,
  activeHint,
}: NonogramBoardProps) {
  const size = puzzle.size;

  // 1. Calculate row and column clues (memoized)
  const rowClues = useMemo(() => generateRowClues(puzzle.solution), [puzzle.solution]);
  const colClues = useMemo(() => generateColClues(puzzle.solution), [puzzle.solution]);

  // 2. Determine which rows and columns are visually resolved by the player
  const resolvedRows = useMemo(() => {
    return grid.map((rowCells, r) => isLineResolved(rowCells, rowClues[r]));
  }, [grid, rowClues]);

  const resolvedCols = useMemo(() => {
    const colResolved: boolean[] = [];
    for (let c = 0; c < size; c++) {
      const colCells = grid.map(row => row[c]);
      colResolved.push(isLineResolved(colCells, colClues[c]));
    }
    return colResolved;
  }, [grid, colClues, size]);

  // 3. Connect gestures and pointer events
  const { handlePointerDown, handlePointerMove, handlePointerUp } = usePuzzlePointer({
    grid,
    activeTool,
    completed,
    saveUndoSnapshot,
    updateGrid,
  });

  // 4. Connect keyboard events
  const { focusedCell, handleKeyDown } = useKeyboardGrid({
    grid,
    activeTool,
    completed,
    saveUndoSnapshot,
    updateGrid,
    setActiveTool,
    undo,
  });

  return (
    <div className="nonogram-board no-select" data-puzzle-size={size}>
      {/* COLUMN CLUES (TOP) */}
      <div
        className="col-clues-container"
        style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}
        aria-label="Column clues"
      >
        {colClues.map((clues, c) => (
          <div
            key={`col-clue-${c}`}
            className="col-clue-line"
            aria-label={`Column ${c + 1} clues: ${clues.join(", ")}`}
          >
            {clues.map((num, idx) => (
              <span
                key={`col-clue-${c}-${idx}`}
                className={`clue-number ${resolvedCols[c] ? "resolved" : ""}`}
              >
                {num}
              </span>
            ))}
          </div>
        ))}
      </div>

      {/* ROW CLUES (LEFT) */}
      <div
        className="row-clues-container"
        style={{ gridTemplateRows: `repeat(${size}, 1fr)` }}
        aria-label="Row clues"
      >
        {rowClues.map((clues, r) => (
          <div
            key={`row-clue-${r}`}
            className="row-clue-line"
            aria-label={`Row ${r + 1} clues: ${clues.join(", ")}`}
          >
            {clues.map((num, idx) => (
              <span
                key={`row-clue-${r}-${idx}`}
                className={`clue-number ${resolvedRows[r] ? "resolved" : ""}`}
              >
                {num}
              </span>
            ))}
          </div>
        ))}
      </div>

      {/* CELL GRID (BOTTOM RIGHT) */}
      <div
        className="grid-cells-container"
        style={{
          gridTemplateColumns: `repeat(${size}, 1fr)`,
          gridTemplateRows: `repeat(${size}, 1fr)`,
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onKeyDown={handleKeyDown}
        role="grid"
        aria-label={`Nonogram Grid Board of size ${size} by ${size}`}
        aria-readonly="false"
      >
        {grid.map((rowCells, r) =>
          rowCells.map((state, c) => {
            const isFocused = focusedCell.row === r && focusedCell.col === c;
            const isHinted = activeHint && activeHint.row === r && activeHint.col === c;
            
            // Grid subdivisions lines for premium Editorial focus (thick grid line every 5 cells)
            const isThickRight = size === 10 && c === 4;
            const isThickBottom = size === 10 && r === 4;

            // Accessibility screen reader state label
            const cellLabel = `Row ${r + 1} Column ${c + 1}. Current state: ${state}.${
              isHinted ? " Hint recommendation." : ""
            }`;

            return (
              <div
                key={`cell-${r}-${c}`}
                className={`grid-cell ${state} ${isHinted ? "hint-pulse" : ""} ${
                  isThickRight ? "thick-right" : ""
                } ${isThickBottom ? "thick-bottom" : ""}`}
                data-row={r}
                data-col={c}
                tabIndex={isFocused ? 0 : -1}
                role="gridcell"
                aria-selected={state === "filled"}
                aria-label={cellLabel}
              />
            );
          })
        )}
      </div>
    </div>
  );
}
