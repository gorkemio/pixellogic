import { useEffect, useRef } from "react";
import { PuzzleCell } from "../game/types";

// Focus trap helper hook
function useFocusTrap(isOpen: boolean, onClose: () => void) {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const modalElement = modalRef.current;
    if (!modalElement) return;

    // Save current active element to restore focus on close
    const previousActiveElement = document.activeElement as HTMLElement;

    const focusableElements = modalElement.querySelectorAll<HTMLElement>(
      'button, [tabindex="0"], a, input, select, textarea'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    // Set initial focus to the first focusable element
    if (firstElement) {
      firstElement.focus();
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key !== "Tab") return;

      if (e.shiftKey) {
        // Shift + Tab
        if (document.activeElement === firstElement && lastElement) {
          lastElement.focus();
          e.preventDefault();
        }
      } else {
        // Tab
        if (document.activeElement === lastElement && firstElement) {
          firstElement.focus();
          e.preventDefault();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      if (previousActiveElement && typeof previousActiveElement.focus === "function") {
        previousActiveElement.focus();
      }
    };
  }, [isOpen, onClose]);

  return modalRef;
}

// ==========================================
// 1. HELP MODAL
// ==========================================
interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function HelpModal({ isOpen, onClose }: HelpModalProps) {
  const modalRef = useFocusTrap(isOpen, onClose);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        ref={modalRef}
        onClick={e => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="help-title"
      >
        <h2 id="help-title" className="modal-title">How to Play</h2>
        <div className="modal-body">
          <ul className="help-list">
            <li>
              <span className="help-dot" />
              <span>Use row and column numbers to reveal the hidden pattern.</span>
            </li>
            <li>
              <span className="help-dot" />
              <span>Numbers show groups of consecutive filled cells.</span>
            </li>
            <li>
              <span className="help-dot" />
              <span>Groups are separated by at least one empty cell.</span>
            </li>
            <li>
              <span className="help-dot" />
              <span>Use <strong>Fill</strong> for pixels and <strong>Mark</strong> (×) for cells you know are empty.</span>
            </li>
            <li>
              <span className="help-dot" />
              <span>Use <strong>Undo</strong> when you want to rethink a move. Ctrl+Z/Cmd+Z also works.</span>
            </li>
          </ul>
        </div>
        <div className="modal-actions">
          <button className="btn-primary" onClick={onClose} aria-label="Close instructions">
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 2. RESTART DIALOG
// ==========================================
interface RestartDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function RestartDialog({ isOpen, onClose, onConfirm }: RestartDialogProps) {
  const modalRef = useFocusTrap(isOpen, onClose);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        ref={modalRef}
        onClick={e => e.stopPropagation()}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="restart-title"
        aria-describedby="restart-desc"
      >
        <h2 id="restart-title" className="modal-title">Restart Puzzle?</h2>
        <p id="restart-desc" className="modal-body">
          This will clear all your progress on the current grid. Your best score record will remain saved.
        </p>
        <div className="modal-actions">
          <button className="btn-secondary" onClick={onClose} aria-label="Keep solving and cancel restart">
            Keep solving
          </button>
          <button
            className="btn-primary"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            aria-label="Confirm restart puzzle"
          >
            Restart
          </button>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 3. COMPLETION MODAL
// ==========================================
interface CompletionModalProps {
  isOpen: boolean;
  puzzleTitle: string;
  solution: PuzzleCell[][];
  moves: number;
  bestMoves: number | null;
  hintsUsed: number;
  onNext: () => void;
  onReplay: () => void;
  onLevels: () => void;
  isLastLevel: boolean;
}

export function CompletionModal({
  isOpen,
  puzzleTitle,
  solution,
  moves,
  bestMoves,
  hintsUsed,
  onNext,
  onReplay,
  onLevels,
  isLastLevel,
}: CompletionModalProps) {
  const modalRef = useFocusTrap(isOpen, onLevels);

  if (!isOpen) return null;

  const size = solution.length;

  return (
    <div className="modal-overlay">
      <div
        className="modal-content"
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="complete-title"
      >
        <h2 id="complete-title" className="modal-title" style={{ textAlign: "center" }}>
          Pattern Revealed
        </h2>
        <div className="modal-body" style={{ textAlign: "center" }}>
          <p style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-primary)" }}>
            {puzzleTitle}
          </p>
          
          {/* Mini Monochrome Visual Preview */}
          <div className="completion-preview-container">
            <div className="completion-canvas-wrapper">
              <div
                className="preview-grid"
                style={{
                  gridTemplateColumns: `repeat(${size}, 1fr)`,
                }}
              >
                {solution.flat().map((cell, idx) => (
                  <div
                    key={idx}
                    className={`preview-cell ${cell === 1 ? "filled" : ""}`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "space-around", marginTop: "12px" }}>
            <div>
              <div className="meta-label">Moves</div>
              <div className="meta-val">{moves}</div>
            </div>
            <div>
              <div className="meta-label">Best Record</div>
              <div className="meta-val">{bestMoves ?? moves}</div>
            </div>
            <div>
              <div className="meta-label">Hints Used</div>
              <div className="meta-val">{hintsUsed}</div>
            </div>
          </div>
        </div>

        <div className="modal-actions" style={{ flexDirection: "column" }}>
          {!isLastLevel && (
            <button className="btn-primary" onClick={onNext} aria-label="Solve next puzzle">
              Next puzzle
            </button>
          )}
          <div style={{ display: "flex", gap: "10px", width: "100%" }}>
            <button className="btn-secondary" onClick={onReplay} aria-label="Replay this level">
              Replay
            </button>
            <button className="btn-secondary" onClick={onLevels} aria-label="Return to level picker">
              Levels list
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
