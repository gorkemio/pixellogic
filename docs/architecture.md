# Pixel Logic - Technical Architecture

## 1. Technical Stack
* **Build Tool**: Vite
* **Library**: React 18+ (using TypeScript in strict mode)
* **Styling**: Vanilla CSS with custom properties for themes
* **Testing**: Vitest + React Testing Library (E2E with Playwright if available, or focused component unit/integration tests)

---

## 2. Directory Structure
```
src/
├── app/
│   ├── App.tsx                   # Main entry / Router / Shell
│   └── App.css                   # Global styles, variables, reset
├── components/
│   ├── Header/                   # Title, logo, theme toggles, help trigger
│   ├── PuzzleMeta/               # Current puzzle title, stats (moves, best, completion)
│   ├── ToolControls/             # Tools (Fill, Mark, Undo, Restart, Hint, Levels)
│   ├── NonogramBoard/            # Board grid, row & column clues
│   ├── CompletionModal/          # Overlay celebrating solution and showing preview
│   ├── RestartDialog/            # Confirmation modal for restart
│   ├── HelpModal/                # How-to-play instruction modal
│   └── LevelPicker/              # Level pack and level grid selection page
├── game/
│   ├── types.ts                  # Type definitions (Puzzle, CellState, Grid, etc.)
│   ├── puzzles.ts                # Level data definitions (Pack 1, 2, 3)
│   ├── clues.ts                  # Pure function for clue generation
│   ├── solver.ts                 # Logical nonogram solver for validation and hints
│   ├── validator.ts              # Puzzle definition integrity checks
│   ├── grid.ts                   # Pure functions for grid transformations
│   ├── cellState.ts              # Logic for cell state transitions
│   ├── completion.ts             # Evaluation logic for completion (canonical comparison)
│   ├── hints.ts                  # Logic to determine hint locations based on solver
│   └── storage.ts                # LocalStorage serialization/deserialization & migrations
├── hooks/
│   ├── usePixelLogicGame.ts      # Core game state reducer/hook (pure logic driver)
│   ├── usePuzzlePointer.ts       # Hook capturing dragging, pointer events & bounds
│   └── useKeyboardGrid.ts        # Keyboard navigation hook for the cells
└── styles/
    └── tokens.css                # Color variables, theme definitions, typography
```

---

## 3. Decoupling Logic from UI
All core game logic operates as pure functional units within the `src/game/` folder:
* **Clue Generation**: `clues.ts` generates clue lists `number[][]` directly from a grid solution array `(0|1)[][]`.
* **Puzzle Validator**: `validator.ts` checks that a puzzle metadata has correct sizes and matches solver properties.
* **Solver**: `solver.ts` contains a logic-only solver that iterates through rows and columns, applying basic line-solving algorithms (intersection, boundary extensions, cross-offs) to verify that a puzzle is solvable *without branching/guessing*.
* **State Management**: A Reducer or standard state hook (`usePixelLogicGame`) coordinates moves, best score comparison, and active cell values. It maintains undo history and handles persistence syncs.
* **Storage**: `storage.ts` manages safe saving, loading, version migrations (`v1`), and fallback values.

This structure guarantees that we can run full tests on the game logic, board state transitions, undo state, clues, and solver without rendering a single React component.
