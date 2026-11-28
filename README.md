<div align="center">

<img src="public/icon-192.png" width="88" alt="Pixel Logic icon" />

# Pixel Logic

**REVEAL • REASON • REST**

A calm nonogram (picross) game for the web.<br/>
Use the number clues to uncover hidden pixel art. Every puzzle can be solved by logic alone, with no guessing.

![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646cff?logo=vite&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-offline_ready-5a0fc8?logo=pwa&logoColor=white)
![Tests](https://img.shields.io/badge/tests-Vitest-6e9f18?logo=vitest&logoColor=white)

</div>

---

## Screenshots

<table>
  <tr>
    <td align="center"><img src="docs/screenshots/game-dark.png" width="260" alt="Pixel Logic puzzle in dark theme" /></td>
    <td align="center"><img src="docs/screenshots/game-light.png" width="260" alt="Pixel Logic puzzle in light theme" /></td>
    <td align="center"><img src="docs/screenshots/levels.png" width="260" alt="Pixel Logic level picker" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Dark theme</sub></td>
    <td align="center"><sub>Light theme</sub></td>
    <td align="center"><sub>Level packs</sub></td>
  </tr>
</table>

## How to play

Each row and column has a clue. The numbers are the lengths of the runs of filled cells in that line, in order. Runs are separated by at least one empty cell.

- **Fill** the cells you know are part of the picture.
- **Mark** (×) the cells you know are empty.
- Fill every clue correctly and the hidden image appears.

Mistakes are never punished on the spot. Take your time.

## Features

- 🖼️ **24 puzzles** in three packs: *First Signals* (5×5), *Pattern Sense* (8×8) and *Quiet Detail* (10×10). Finishing a puzzle unlocks the next one.
- 🧠 **Logic only, no guessing.** A built-in line solver works through each puzzle one row or column at a time, the way a person would, to prove it can be solved without guessing. See [`docs/solver-validation.md`](docs/solver-validation.md).
- 💡 **Hints from the solver.** A hint highlights one cell you can work out next. It never fills it for you.
- ✍️ **Drag to fill or mark.** The first cell you touch sets the action for the whole drag, so you don't flip cells by accident. A whole drag counts as one undo step.
- ↩️ **Undo and restart**, with a confirmation step before you lose progress.
- ⌨️ **Fully playable from the keyboard**, with screen-reader labels.
- 🌗 **Dark theme first**, with a carefully tuned light theme.
- 🔊 **Synthesized sound.** Every sound is generated live with the Web Audio API, and there are no audio files.
- 💾 **Progress and the current puzzle are saved** to `localStorage`.
- 🔌 **Installable PWA** that also works offline.

## Controls

| Action | Touch / Mouse | Keyboard |
| --- | --- | --- |
| Move focus | — | Arrow keys |
| Use the current tool | Tap or drag over cells | `Space` / `Enter` |
| Fill tool | **Fill** button | `F` |
| Mark tool | **Mark** button | `M` |
| Undo | **Undo** button | `Ctrl/Cmd + Z` |
| Close a dialog | — | `Escape` |

## Tech stack

| | |
| --- | --- |
| **UI** | React 19, TypeScript, plain CSS design tokens and system fonts. No external assets. |
| **Build** | Vite 6, `vite-plugin-pwa` |
| **Audio** | Web Audio API |
| **Quality** | Vitest, React Testing Library, ESLint |

## Getting started

```bash
git clone https://github.com/gorkemio/pixellogic.git
cd pixellogic
npm install
npm run dev
```

Then open the local URL that Vite prints.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` / `build:games` | Build for the `/games/pixellogic/` path |
| `npm run build:subdomain` | Build for a root `/` deployment |
| `npm run preview` | Serve the production build locally |
| `npm test` | Run the solver, clue and component tests |
| `npm run lint` | Lint with ESLint |
| `npm run typecheck` | Type-check the project |

> **Note:** On Node.js 25 and later, the built-in `localStorage` hides the jsdom one. Run the tests with
> `NODE_OPTIONS=--no-experimental-webstorage npm test`.

## Project structure

```
src/
├── game/        # Pure logic: puzzles, clues, solver, hints, completion, storage
├── hooks/       # usePixelLogicGame, usePuzzlePointer, useKeyboardGrid, useGameAudio
├── components/  # NonogramBoard, LevelPicker, ToolControls, PuzzleMeta, Header, modals
├── audio/       # Web Audio engine and sound presets
└── styles/      # Design tokens
docs/            # Game design, puzzle system, solver validation, level design, test plans
```

## Part of a collection

Pixel Logic is one of four calm, focus-friendly puzzle games built on the same foundations:

| Game | Genre | Tagline |
| --- | --- | --- |
| [**2048 Nova**](https://github.com/gorkemio/2048nova) | Number merging | Classic puzzle |
| [**Flow State**](https://github.com/gorkemio/flowstate) | Path connection | Connect • Breathe • Complete |
| [**Block Ritual**](https://github.com/gorkemio/blockritual) | Block placement | Place • Clear • Repeat |
| **Pixel Logic** | Nonogram | Reveal • Reason • Rest |
