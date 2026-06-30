import { useMemo } from "react";
import { PuzzleDefinition, GameProgress } from "../game/types";
import { PUZZLES } from "../game/puzzles";

interface LevelPickerProps {
  progress: GameProgress;
  activePuzzle: PuzzleDefinition | null;
  onSelectLevel: (puzzle: PuzzleDefinition) => void;
}

export function LevelPicker({ progress, activePuzzle, onSelectLevel }: LevelPickerProps) {
  // 1. Group puzzles by pack
  const packs = useMemo(() => {
    const grouped: Record<string, { title: string; puzzles: PuzzleDefinition[] }> = {};
    
    PUZZLES.forEach(puzzle => {
      if (!grouped[puzzle.packId]) {
        grouped[puzzle.packId] = {
          title: puzzle.packTitle,
          puzzles: [],
        };
      }
      grouped[puzzle.packId].puzzles.push(puzzle);
    });

    return Object.entries(grouped).map(([id, data]) => ({
      id,
      ...data,
    }));
  }, []);

  // 2. Helper to check if a level is unlocked
  // Rule: Level N is unlocked if N is index 0 (of all puzzles) OR if the level before it is completed.
  const isLevelUnlocked = (puzzle: PuzzleDefinition) => {
    const globalIdx = PUZZLES.findIndex(p => p.id === puzzle.id);
    if (globalIdx === 0) return true; // First level is always unlocked

    const previousPuzzle = PUZZLES[globalIdx - 1];
    return !!progress.completedPuzzles[previousPuzzle.id]?.completed;
  };

  return (
    <div className="picker-container" aria-label="Level select dashboard">
      {packs.map(pack => {
        // Calculate completed counts for this pack
        const completedInPack = pack.puzzles.filter(
          p => progress.completedPuzzles[p.id]?.completed
        ).length;
        const totalInPack = pack.puzzles.length;

        return (
          <section key={pack.id} className="pack-section" aria-labelledby={`pack-title-${pack.id}`}>
            <div className="pack-title-section">
              <h2 id={`pack-title-${pack.id}`} className="pack-title">
                {pack.title}
              </h2>
              <span className="pack-meta">
                {completedInPack} / {totalInPack} completed
              </span>
            </div>

            <div className="levels-grid">
              {pack.puzzles.map(puzzle => {
                const isUnlocked = isLevelUnlocked(puzzle);
                const isCompleted = !!progress.completedPuzzles[puzzle.id]?.completed;
                const isActive = activePuzzle?.id === puzzle.id;
                const best = progress.completedPuzzles[puzzle.id]?.bestMoves;
                const globalIndex = PUZZLES.findIndex(p => p.id === puzzle.id) + 1;

                const cardLabel = `Level ${globalIndex}: ${
                  isUnlocked ? puzzle.title : "Locked"
                }. ${isCompleted ? `Completed. Best record: ${best} moves.` : ""}${
                  isActive ? " Active suspended puzzle." : ""
                }`;

                return (
                  <button
                    key={puzzle.id}
                    className={`level-card ${!isUnlocked ? "locked" : ""} ${
                      isCompleted ? "completed" : ""
                    } ${isActive ? "active" : ""}`}
                    disabled={!isUnlocked}
                    onClick={() => onSelectLevel(puzzle)}
                    aria-label={cardLabel}
                    title={isUnlocked ? `Play ${puzzle.title}` : "Solve previous levels to unlock"}
                    style={{
                      borderWidth: isActive ? "2px" : "1px",
                      borderColor: isActive ? "var(--color-focus-ring)" : undefined,
                    }}
                  >
                    {isUnlocked ? (
                      <>
                        <span className="level-index">{globalIndex}</span>
                        <span className="level-title">{puzzle.title}</span>
                        
                        {isCompleted && (
                          <span className="level-badge" aria-hidden="true">
                            {/* Checkmark Icon */}
                            <svg
                              width="12"
                              height="12"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="var(--cell-bg-filled)"
                              strokeWidth="4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          </span>
                        )}

                        {isCompleted && best !== null && best !== undefined && (
                          <span className="level-best">{best}m</span>
                        )}
                      </>
                    ) : (
                      <>
                        {/* Lock Icon */}
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="var(--color-text-muted)"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                        </svg>
                        <span className="level-title" style={{ color: "var(--color-text-muted)" }}>
                          Locked
                        </span>
                      </>
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
