# PWA Audit

This document audits the project PWA characteristics and details the configuration required for installation, offline execution, and auto-updating.

---

## 1. PWA Package Dependency Choice
To configure a modern React PWA on Vite:
* We will use **`vite-plugin-pwa`** (Vite PWA Plugin) version `^0.21.0`.
* This plugin integrates cleanly with Vite's asset bundling (injecting asset hashes dynamically) and avoids writing brittle manual Service Worker scripts.
* Precache manifests are generated at build time, ensuring offline support for all bundle files.

---

## 2. Precaching and Service Worker Strategy
* **Precache Assets**: `index.html`, all compiled `.js` and `.css` files under `dist/assets/`, SVG icons, PNG app icons, and manifest declarations.
* **Offline Fallback**: When the app is offline, the service worker intercept index navigations and serve the cached App Shell.
* **Scope Isolation**:
  * For Path Deployment (`/games/pixellogic/`), the Service Worker scope must be limited strictly to `/games/pixellogic/`. It must not handle caching or routing for `gorkem.io/` or other subfolders.
  * For Subdomain Deployment (`/`), the scope will be `/`.

---

## 3. Update Mechanism
* **Register Type**: `prompt` (prompt for update).
* **Behavior**:
  1. When a new Service Worker is detected, it is downloaded in the background and transitions to the `waiting` state.
  2. The app listens to the service worker's state and displays a custom non-blocking "Update Toast" to the user saying: "New version ready" with "Reload" and "Later" buttons.
  3. When "Reload" is clicked, we send a message to trigger `skipWaiting` on the new service worker, and reload the browser tab after the new service worker claims control, ensuring the player is served the latest assets without losing their puzzle progress.
