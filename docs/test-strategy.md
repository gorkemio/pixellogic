# Test Strategy

This document details the strategy for verifying the robustness of the Audio Engine and PWA precaching setups.

---

## 1. Unit Testing Goals
We will write clean, mocks-based unit tests for:

1. **Audio Preferences**:
   * Verify sound preference starts as `false` (disabled) by default.
   * Verify updating sound preferences updates the LocalStorage settings model correctly.
   * Verify that when sound is disabled, no `AudioContext` is created or invoked.

2. **Web Audio Player triggers**:
   * Verify that triggering a sound event with sound enabled calls `AudioContext` functions.
   * Verify that pointer drag events throttles sound triggers to prevent continuous spam.

3. **PWA manifest accessibility**:
   * Verify that we can resolve build configuration paths and the manifest URL correctly.

---

## 2. Manual Caching and Caching Verification
* We will verify the precache list inside browser developer tools under **Application** $\to$ **Cache Storage**.
* We will verify the Service Worker scope under **Application** $\to$ **Service Workers** to confirm it is limited strictly to `/games/pixellogic/` (on path build) or `/` (on subdomain build).
* We will simulate offline mode using Chrome DevTools' Network throttling ("Offline") to confirm that the app shell loads successfully.
