# Issue #66: Phase 10 : Core - Automatic Tab Hibernation & Memory Saver

- **State**: PLANNED / ROADMAP
- **Milestone**: Phase 10: Best-of-Every-Browser Core
- **Labels**: `enhancement, main-process, performance, phase-10`

---

## Overview

Implement Edge-grade automatic tab sleeping that freezes idle WebContentsView instances after a configurable timeout, eliminating Chrome/Electron RAM bloat while preserving scroll and form state.

---

## Scope & Boundaries

### In Scope

- Configurable inactivity timer (e.g. 15m, 30m, 1h, never) and domain allowlist.
- Snapshot URL, scroll offset, title, and favicon before discarding WebContentsView.
- Visual 'sleeping' badge/dimming on hibernated tabs in the tab strip.
- Instant wake-up and state restoration on tab focus.

---

## Acceptance Criteria (Definition of Done)

- [ ] Hibernated tabs drop renderer process memory to ~0 MB.
- [ ] Audio-playing, pinned, or form-dirty tabs are excluded from auto-sleep.
- [ ] Focusing a sleeping tab restores its URL and scroll position seamlessly.
