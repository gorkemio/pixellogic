# Implementation Plan - PWA & Web Audio Enchancements

This document maps out the specific files and code blocks we will modify to add minimal Web Audio, PWA capabilities, and flexible path deployment support.

---

## Proposed Changes

### 1. Build and Config Configurations

#### `[MODIFY]` [vite.config.ts](file:///Users/mba/Documents/Projects/pixellogic/vite.config.ts)
* Change base-path mapping based on environment variables (`process.env.VITE_BASE_PATH`).
* Integrate `vite-plugin-pwa` with custom service worker configurations:
  * Register type: `prompt`
  * Manifest configurations (name, short name, colors, standalone display, maskable icons).
  * Auto-generation of service worker precache lists.

#### `[MODIFY]` [package.json](file:///Users/mba/Documents/Projects/pixellogic/package.json)
* Add `vite-plugin-pwa` dependency.
* Add production build scripts:
  * `"build:games"`: Cross-env compilation for `/games/pixellogic/`.
  * `"build:subdomain"`: Cross-env compilation for `/`.

### 2. Audio Subsystem Implementation

#### `[NEW]` [src/audio/types.ts](file:///Users/mba/Documents/Projects/pixellogic/src/audio/types.ts)
* Define typescript types for `SoundPreset`, `SoundEffect`, and preference settings.

#### `[NEW]` [src/audio/soundPresets.ts](file:///Users/mba/Documents/Projects/pixellogic/src/audio/soundPresets.ts)
* Define frequency arrays, waveforms, gain volumes, and envelope timings for each sound trigger.

#### `[NEW]` [src/audio/audioEngine.ts](file:///Users/mba/Documents/Projects/pixellogic/src/audio/audioEngine.ts)
* Implement the Singleton `AudioEngine` class:
  * Lazy initialization of `AudioContext`.
  * Check sound preference state (if disabled, context is never initialized).
  * Tone synthesizers utilizing OscillatorNodes and GainNodes with smooth exponential volume ramp downs.
  * Pointer drag tick throttle (min 80ms gaps).

#### `[NEW]` [src/hooks/useGameAudio.ts](file:///Users/mba/Documents/Projects/pixellogic/src/hooks/useGameAudio.ts)
* Create standard React hooks wrapping around the singleton `AudioEngine` instance to play sound presets on game events.

### 3. PWA Integrations & Toast Components

#### `[NEW]` [src/components/UpdateToast.tsx](file:///Users/mba/Documents/Projects/pixellogic/src/components/UpdateToast.tsx)
* Add a non-blocking, keyboard-accessible screen reader live-region component that alerts players when a new version of the app is available, offering clean "Reload" and "Later" choices.

#### `[MODIFY]` [src/App.tsx](file:///Users/mba/Documents/Projects/pixellogic/src/App.tsx)
* Integrate `UpdateToast` component.
* Wire sound state controls to header.
* Connect game loop callbacks (move, fill, mark, restart, completion) to the sound trigger engine.

#### `[MODIFY]` [src/components/Header.tsx](file:///Users/mba/Documents/Projects/pixellogic/src/components/Header.tsx)
* Add sound toggle button (`.icon-btn` with 44px hit dimensions) as the leftmost header control.
* Display custom volume/mute SVG indicators.

#### `[MODIFY]` [src/App.css](file:///Users/mba/Documents/Projects/pixellogic/src/App.css)
* Add styles for `UpdateToast` overlay block positioning.
