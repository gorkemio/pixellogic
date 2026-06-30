import { PuzzleDefinition } from "../game/types";
import { PUZZLES } from "../game/puzzles";

interface PuzzleMetaProps {
  puzzle: PuzzleDefinition;
  moves: number;
  bestMoves: number | null;
}

export function PuzzleMeta({ puzzle, moves, bestMoves }: PuzzleMetaProps) {
  const globalIndex = PUZZLES.findIndex(p => p.id === puzzle.id) + 1;
  return (
    <section className="meta-panel" aria-label="Puzzle statistics">
      <div className="meta-group">
        <span className="meta-label">Level</span>
        <span className="meta-val">
          {globalIndex}: {puzzle.title}
        </span>
      </div>
      <div className="meta-group">
        <span className="meta-label">Pack</span>
        <span className="meta-val">{puzzle.packTitle}</span>
      </div>
      <div className="meta-group" style={{ alignItems: "flex-end" }}>
        <span className="meta-label">Moves</span>
        <span className="meta-val" aria-live="polite">
          {moves}
        </span>
      </div>
      <div className="meta-group" style={{ alignItems: "flex-end" }}>
        <span className="meta-label">Best Record</span>
        <span className="meta-val">
          {bestMoves !== null ? `${bestMoves} moves` : "—"}
        </span>
      </div>
    </section>
  );
}
