# Issue #72: Phase 10 : Core - Chrome MV3 Extension Compatibility Layer

- **State**: PLANNED / ROADMAP
- **Milestone**: Phase 10: Best-of-Every-Browser Core
- **Labels**: `enhancement, main-process, architecture, phase-10`

---

## Overview

Support loading essential Chrome Manifest V3 extensions (password managers, dev tools, accessibility helpers) via electron-chrome-extensions / MV3 polyfill without Google account lock-in.

---

## Scope & Boundaries

### In Scope

- Extension loader from unpacked folder or .crx archive.
- MV3 chrome.storage, chrome.tabs, chrome.action, and declarativeNetRequest subset.
- Extension manager UI with per-extension permissions & enable/disable toggle.
- Strict sandboxing so extensions cannot access Nous internal IPC.

---

## Acceptance Criteria (Definition of Done)

- [ ] Sample MV3 extensions install, render popup actions, and persist storage.
- [ ] Extensions cannot invoke privileged Electron main-process APIs.
- [ ] Extension state survives restarts.
