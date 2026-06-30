# Audio Design Plan

This document defines the tone specifications, synthesizer parameters, oscillator shapes, and structural files required to implement the Web Audio system for **Pixel Logic**.

---

## 1. Presets and Tone Specifications

To maintain an editorial, serene focus-game feel, we will use soft triangle and sine waves with custom exponential gain envelopes to eliminate clicky start/end artifacts.

| Event | Preset Type | Waveform | Frequencies (Hz) | Duration (ms) | Volume Gain | Description |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Sound Enable** | Confirmation | Triangle | `330` $\to$ `440` | `150ms` | `0.1` | A brief upward double-tone (E4 to A4). |
| **Fill Cell** | Tap (Ink) | Triangle + Lowpass | `180` $\to$ `90` | `60ms` | `0.12` | Low pitch decay simulating soft ink placement. |
| **Mark Cell** | Tick (Pencil) | Sine | `400` $\to$ `350` | `40ms` | `0.06` | Higher frequency but extremely soft tick. |
| **Undo** | Backtrack | Sine | `220` $\to$ `165` | `100ms` | `0.08` | A descending sliding note. |
| **Restart Confirmed** | Reset | Triangle | `220` $\to$ `330` | `150ms` | `0.08` | Clean rising interval. |
| **Hint Guide** | Suggestion | Sine | `554` $\to$ `659` | `120ms` | `0.08` | High, sparkling warm notes (C#5 to E5). |
| **Completion** | Solved | Triangle | `440` $\to$ `554` $\to$ `659` | `250ms` | `0.1` | Slow arpeggiated A-major triad (A4-C#5-E5). |
| **Next Puzzle** | Transition | Sine | `330` $\to$ `440` | `120ms` | `0.07` | Gentle upward interval. |

---

## 2. Directory Structure and Files
We will create three clean, decoupled files inside `src/audio/`:
1. `src/audio/types.ts`: Audio system type interfaces.
2. `src/audio/soundPresets.ts`: Preset frequency and shape specifications.
3. `src/audio/audioEngine.ts`: The singleton audio controller that manages the `AudioContext`, gain configurations, oscillator states, and handles play events.
4. `src/hooks/useGameAudio.ts`: A hook to easily bind game view actions to the AudioEngine.

---

## 3. Playback Controls and Memory Management
* **Volume Envelope**: Every sound must construct a `GainNode` and apply `exponentialRampToValueAtTime` or `linearRampToValueAtTime` to smoothly decay to `0.0001` before ending. This prevents pop sounds.
* **Connection Lifecycle**: Oscillators will start, synthetically play, stop, and then call `disconnect()` on both themselves and the gain nodes to prevent leaks in memory.
* **Drag Debounce**: When dragging through multiple cells, we will only trigger a sound tick if at least `80ms` has elapsed since the last tick, preventing rapid sound spam.
