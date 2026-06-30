# Physical Device Test Plan

This document details the manual checklist to verify **Pixel Logic** PWA, Web Audio, and touch drag features on physical iOS and Android devices.

---

## 1. Test Matrix Summary

| Environment | Device & OS | Browser & Version | Status |
| :--- | :--- | :--- | :--- |
| **Physical iOS** | *iPhone (Safari)* | iOS Safari | `Not executed` |
| **Physical Android** | *Android (Chrome)* | Android Chrome | `Not executed` |

*Note: Since the agent execution environment does not have physical mobile device bridges attached, these tests are marked as `Not executed`. If the user deploys or runs on physical devices, they can follow the instructions below to verify.*

---

## 2. Test Steps Checklist

### Test Case 1: Audio Activation and Preferences
* **Steps**:
  1. Open the app on the device.
  2. Verify that game audio starts as **OFF** by default (sound utility icon shows disabled state).
  3. Click/Tap the sound toggle button.
  4. Verify that a short confirmation tone plays.
  5. Play the game and verify that tap and mark gestures emit quiet tones.
  6. Reload the page and verify that sound preference is restored to **ON** and plays.
* **iOS Status**: `Not executed`
* **Android Status**: `Not executed`

### Test Case 2: PWA Installation and Maskable Icons
* **Steps**:
  1. Open the URL in Safari (iOS) or Chrome (Android).
  2. For iOS: Tap "Share" $\to$ "Add to Home Screen".
  3. For Android: Click the browser menu $\to$ "Install App".
  4. Verify the app launcher icon renders correctly (maskable safe margins apply, no clipping).
  5. Launch the game from the home screen.
  6. Verify the game loads in full-screen standalone mode without showing browser address bars.
* **iOS Status**: `Not executed`
* **Android Status**: `Not executed`

### Test Case 3: Swipe Drag and Touch Physics
* **Steps**:
  1. Enter a level.
  2. Drag your finger across a row of cells.
  3. Verify that cells toggle correctly to the initial target state.
  4. Verify that dragging doesn't cause page scrolling or vertical bounce.
  5. Verify that dragging does not trigger continuous sound spam (only a soft tick).
* **iOS Status**: `Not executed`
* **Android Status**: `Not executed`

### Test Case 4: Offline State Recovery
* **Steps**:
  1. Disconnect the device from cellular and Wi-Fi data.
  2. Terminate the app container, then reopen it from the Home Screen or browser tab.
  3. Verify that the app shell loads successfully.
  4. Play and complete a level offline.
  5. Verify progress and moves records are saved to LocalStorage and persist.
* **iOS Status**: `Not executed`
* **Android Status**: `Not executed`
