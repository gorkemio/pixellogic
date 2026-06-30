
interface ToolControlsProps {
  activeTool: "fill" | "mark";
  onChangeActiveTool: (tool: "fill" | "mark") => void;
  canUndo: boolean;
  onUndo: () => void;
  onRestart: () => void;
  onHint: () => void;
  onOpenPicker: () => void;
}

export function ToolControls({
  activeTool,
  onChangeActiveTool,
  canUndo,
  onUndo,
  onRestart,
  onHint,
  onOpenPicker,
}: ToolControlsProps) {
  return (
    <section className="controls-panel" aria-label="Game controls">
      {/* 1. Mode Switcher (Segment Control) */}
      <div className="tool-segment-container" role="radiogroup" aria-label="Drawing tools">
        <button
          className={`tool-segment-btn ${activeTool === "fill" ? "active" : ""}`}
          onClick={() => onChangeActiveTool("fill")}
          role="radio"
          aria-checked={activeTool === "fill"}
          aria-label="Use Fill Tool to paint pixels (F key)"
        >
          {/* Fill Pen/Square Icon */}
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="currentColor"
            style={{ marginRight: "4px" }}
          >
            <rect x="3" y="3" width="18" height="18" rx="2" />
          </svg>
          Fill (F)
        </button>
        <button
          className={`tool-segment-btn ${activeTool === "mark" ? "active" : ""}`}
          onClick={() => onChangeActiveTool("mark")}
          role="radio"
          aria-checked={activeTool === "mark"}
          aria-label="Use Mark Tool to cross out empty cells (M key)"
        >
          {/* Cross Icon */}
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            style={{ marginRight: "4px" }}
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
          Mark (M)
        </button>
      </div>

      {/* 2. Action row */}
      <div className="tool-actions-row">
        <button
          className="action-btn"
          disabled={!canUndo}
          onClick={onUndo}
          aria-label="Undo last move"
          title="Undo last move (Ctrl/Cmd+Z)"
        >
          {/* Undo Curved Arrow */}
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 7v6h6" />
            <path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13" />
          </svg>
          <span>Undo</span>
        </button>

        <button
          className="action-btn"
          onClick={onRestart}
          aria-label="Clear board and restart puzzle"
          title="Clear board and restart puzzle"
        >
          {/* Restart/Reset Circle Arrow */}
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
          </svg>
          <span>Restart</span>
        </button>

        <button
          className="action-btn"
          onClick={onHint}
          aria-label="Suggest a logical move"
          title="Suggest a logical move"
        >
          {/* Hint/Bulb Icon */}
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A5 5 0 0 0 8 8c0 1 .5 2.5 1.5 3.5.8.8 1.3 1.5 1.5 2.5" />
            <path d="M9 18h6M10 22h4" />
          </svg>
          <span>Hint</span>
        </button>

        <button
          className="action-btn"
          onClick={onOpenPicker}
          aria-label="Return to level selector menu"
          title="Return to level selector menu"
        >
          {/* Level Picker/Grid Icon */}
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="3" width="7" height="7" />
            <rect x="14" y="3" width="7" height="7" />
            <rect x="14" y="14" width="7" height="7" />
            <rect x="3" y="14" width="7" height="7" />
          </svg>
          <span>Levels</span>
        </button>
      </div>
    </section>
  );
}
