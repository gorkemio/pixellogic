# Task List

This document details the step-by-step development sequence for PWA, Web Audio, and deployment configurations.

---

## Phase 7: Minimal Web Audio API
- [ ] Install PWA dev dependencies (`vite-plugin-pwa`) and cross-env tools
- [ ] Create `src/audio/types.ts`
- [ ] Create `src/audio/soundPresets.ts`
- [ ] Create `src/audio/audioEngine.ts`
- [ ] Create `src/hooks/useGameAudio.ts`
- [ ] Modify `src/components/Header.tsx` to add the sound preference controls
- [ ] Modify `src/App.tsx` to connect cell, restart, hint, next puzzle, and undo events to sound triggers
- [ ] Add sound preference variables to local storage loaders/savers in `src/game/storage.ts`
- [ ] Write audio engine unit tests

---

## Phase 8: PWA, Manifest, Service Worker & Toast
- [ ] Add standard masked, apple-touch, and favicon PNG and SVG icons to the public folder
- [ ] Modify `vite.config.ts` to configure `vite-plugin-pwa` (manifest, cache lists, custom base path support)
- [ ] Modify `package.json` to define build:games and build:subdomain run commands
- [ ] Create the `src/components/UpdateToast.tsx` component
- [ ] Modify `src/App.tsx` to register PWA update callbacks and render the toast
- [ ] Add toast and styling rules to `src/App.css`

---

## Phase 9: QA & Build Verification
- [ ] Run `npm run lint` and verify clean code
- [ ] Run `npm run typecheck` to confirm compilation
- [ ] Run `npm run test` to verify all 42+ unit tests pass
- [ ] Compile production builds using all three scripts (`npm run build`, `npm run build:games`, `npm run build:subdomain`)
- [ ] Run preview servers and verify scopes, caching, manifest loads, and fallback routing in browser developer tools
- [ ] Produce final Delivery Report
