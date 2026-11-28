# Issue #73: Phase 10 : Core - PWA & Site-as-App Window Mode

- **State**: PLANNED / ROADMAP
- **Milestone**: Phase 10: Best-of-Every-Browser Core
- **Labels**: `enhancement, main-process, os-integration, phase-10`

---

## Overview

Allow installing any web app or PWA as a standalone minimal-chrome app window with OS shortcut/taskbar integration and isolated window state.

---

## Scope & Boundaries

### In Scope

- Detect manifest.webmanifest and offer 'Install Site as App'.
- Launch standalone frameless/minimal-titlebar app window.
- Create OS desktop/start-menu shortcut where supported.
- Independent icon and window bounds persistence.

---

## Acceptance Criteria (Definition of Done)

- [ ] Any URL can be launched in standalone App Mode.
- [ ] App Mode windows hide tab strip and address bar chrome.
- [ ] Closing an App Mode window does not close the main browser.
