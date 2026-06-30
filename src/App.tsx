import { useState } from "react";
import { Header } from "./components/Header";
import { LevelPicker } from "./components/LevelPicker";
import { PuzzleMeta } from "./components/PuzzleMeta";
import { ToolControls } from "./components/ToolControls";
import { NonogramBoard } from "./components/NonogramBoard";
import { HelpModal, RestartDialog, CompletionModal } from "./components/Modals";
import { usePixelLogicGame } from "./hooks/usePixelLogicGame";
import { PUZZLES } from "./game/puzzles";
import { UpdateToast } from "./components/UpdateToast";
import "./App.css";

function App() {
  const {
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
  } = usePixelLogicGame();

  // Dialog visual toggle states
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [isRestartOpen, setIsRestartOpen] = useState(false);

  // Helper check for the last level of all packs
  const isLastLevel = activePuzzle
    ? PUZZLES.findIndex(p => p.id === activePuzzle.id) === PUZZLES.length - 1
    : false;

  const currentBestRecord = activePuzzle
    ? progress.completedPuzzles[activePuzzle.id]?.bestMoves ?? null
    : null;

  return (
    <div className="app-container">
      {/* HEADER SECTION */}
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenHelp={() => setIsHelpOpen(true)}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
      />

      {/* MAIN VIEW AREA */}
      <main style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        {currentView === "picker" ? (
          /* Level picker dashboard page */
          <LevelPicker
            progress={progress}
            activePuzzle={activePuzzle}
            onSelectLevel={selectLevel}
          />
        ) : (
          /* Active puzzle playing view */
          activePuzzle && (
            <div className="game-container">
              {/* Stat metadata row */}
              <PuzzleMeta
                puzzle={activePuzzle}
                moves={moves}
                bestMoves={currentBestRecord}
              />

              {/* Game board */}
              <NonogramBoard
                puzzle={activePuzzle}
                grid={grid}
                activeTool={activeTool}
                completed={completed}
                saveUndoSnapshot={saveUndoSnapshot}
                updateGrid={updateGrid}
                setActiveTool={setActiveTool}
                undo={undo}
                activeHint={activeHint}
              />

              {/* Toolbar Controls */}
              <ToolControls
                activeTool={activeTool}
                onChangeActiveTool={setActiveTool}
                canUndo={undoHistory.length > 0}
                onUndo={undo}
                onRestart={() => setIsRestartOpen(true)}
                onHint={triggerHint}
                onOpenPicker={() => setCurrentView("picker")}
              />
            </div>
          )
        )}
      </main>

      {/* OVERLAY DIALOGS & MODALS */}
      <HelpModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />

      <RestartDialog
        isOpen={isRestartOpen}
        onClose={() => setIsRestartOpen(false)}
        onConfirm={restart}
      />

      {activePuzzle && (
        <CompletionModal
          isOpen={completed}
          puzzleTitle={activePuzzle.title}
          solution={activePuzzle.solution}
          moves={moves}
          bestMoves={currentBestRecord}
          hintsUsed={hintsUsed}
          onNext={nextPuzzle}
          onReplay={restart}
          onLevels={() => setCurrentView("picker")}
          isLastLevel={isLastLevel}
        />
      )}

      {/* PWA Update Notification */}
      <UpdateToast />
    </div>
  );
}

export default App;
