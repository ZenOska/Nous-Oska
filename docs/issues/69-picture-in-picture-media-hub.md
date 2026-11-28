# Issue #69: Phase 10 : Core - Unified Media Hub & Floating Picture-in-Picture

- **State**: PLANNED / ROADMAP
- **Milestone**: Phase 10: Best-of-Every-Browser Core
- **Labels**: `enhancement, renderer, main-process, phase-10`

---

## Overview

Build a global toolbar Media Hub and always-on-top Picture-in-Picture controller with per-tab audio mute/volume controls and optional auto-PiP on tab switch.

---

## Scope & Boundaries

### In Scope

- Toolbar Media Hub listing all tabs currently playing audio/video.
- Play/pause, seek, mute, and per-tab volume slider.
- Always-on-top floating PiP window with optional auto-trigger when leaving a video tab.
- OS media-key (MPRIS / SMTC) integration.

---

## Acceptance Criteria (Definition of Done)

- [ ] Media Hub accurately reflects active audio/video tabs.
- [ ] Users can mute or control playback of background tabs from any tab.
- [ ] PiP window stays on top and returns to source tab on close.
