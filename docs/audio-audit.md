# Audio Audit

This document audits the current codebase and tech stack of **Pixel Logic** to design a clean, responsive, and performant Web Audio feedback engine.

---

## 1. Technical Stack Review
* **Framework**: React 18, Vite 6, TypeScript 5.6.
* **Styling**: Vanilla CSS with custom properties for layout limits and dark/light themes.
* **Testing**: Vitest + React Testing Library (RTL) running in JSDOM.
* **Target Package Manager**: `npm`.

---

## 2. Event Hook Triggers
We need to audit where sounds should be dispatched without polluting our pure game logic files:
1. **Fill Action**: Sourced in `usePixelLogicGame.ts` under cell toggles (when `activeTool === "fill"` and cell state transitions).
2. **Mark Action**: Sourced in `usePixelLogicGame.ts` (when `activeTool === "mark"` and cell state transitions).
3. **Undo Action**: Triggered via `undo` function in `usePixelLogicGame.ts`.
4. **Restart Puzzle**: Confirmed inside the restart confirm modal callback (`restart()` in `usePixelLogicGame.ts`).
5. **Hint Active**: Triggered inside `triggerHint()` in `usePixelLogicGame.ts`.
6. **Puzzle Completion**: Triggered inside `checkPuzzleCompletion()` or where `completed` state becomes `true` in `usePixelLogicGame.ts`.
7. **Next Level**: Triggered inside `nextPuzzle()` transition in `usePixelLogicGame.ts`.

---

## 3. Web Audio Autoplay Policy & Constraints
Modern browsers (Safari, Chrome, Edge) block audio synthesis until a user interaction (click, tap, keydown) occurs on the document:
* **AudioContext State**: Starts as `suspended`. Calling synthetic sounds will fail or log console errors unless the user has interacted.
* **Autoplay Mitigation**:
  1. We must lazy-initialize the Web Audio `AudioContext`.
  2. The initialization must happen on the first active user gesture (e.g. clicking the sound toggle, toggle cell, clicking a Level).
  3. If the user preference for sound is `disabled` (which is the default), we must **never** instantiate the `AudioContext` or connect nodes.
  4. The sound state must be decoupled from the core grid calculations so that game state never blocks on audio playback.
