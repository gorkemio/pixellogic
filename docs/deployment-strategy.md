# Deployment Strategy

This document details the configuration required to build and deploy **Pixel Logic** to both path-based subdirectories and standalone subdomains.

---

## 1. Target Configurations

| Deployment Type | Base Path | Target URL | Service Worker Scope |
| :--- | :--- | :--- | :--- |
| **Path Deployment** (Default Canonical) | `/games/pixellogic/` | `https://gorkem.io/games/pixellogic/` | `/games/pixellogic/` |
| **Subdomain Deployment** (Standalone) | `/` | `https://pixellogic.gorkem.io/` | `/` |

---

## 2. Root-Relative Asset Risks and Base Configs
Vite defaults to serving assets from `/` (root relative).
* If a site is deployed to `/games/pixellogic/`, a root-relative import like `<script src="/assets/index.js">` will look for the asset at `gorkem.io/assets/index.js` instead of `gorkem.io/games/pixellogic/assets/index.js`, throwing 404 errors!
* **Resolution**: All build configurations must adjust Vite's `base` compiler setting at compile time.
* We will implement three build scripts in `package.json`:
  1. `npm run build` (Default, uses the path deployment base `/games/pixellogic/`).
  2. `npm run build:games` (Explicitly uses `/games/pixellogic/`).
  3. `npm run build:subdomain` (Uses `/`).

---

## 3. Server-Side Caching and HTTP Headers Recommendation
To guarantee that users always receive updates quickly without cache collisions:

1. **No-Cache (Always Revalidate)**:
   * Files: `index.html`, `registerSW.js`, `sw.js`, `manifest.webmanifest`.
   * Headers:
     ```http
     Cache-Control: no-cache, no-store, must-revalidate
     Pragma: no-cache
     Expires: 0
     ```

2. **Immutable Caching (Long-Lived Cache)**:
   * Files: `assets/*.js`, `assets/*.css`, favicon, and PNG images.
   * Headers:
     ```http
     Cache-Control: public, max-age=31536000, immutable
     ```

3. **HTTPS Enforcement**:
   * PWA features (Service Workers) require HTTPS. Hosting layers must redirect HTTP requests to HTTPS.

4. **Canonical Canonical Redirection**:
   * Since `https://gorkem.io/games/pixellogic/` is the canonical URL:
   * If subdomain deployment is active (`pixellogic.gorkem.io`), the hosting provider should ideally redirect users to the canonical path, or have `canonical` meta tag pointing to `https://gorkem.io/games/pixellogic/` to avoid SEO indexing duplicates.
