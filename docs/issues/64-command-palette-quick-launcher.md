# Issue #64: Phase 10 : Core - Universal Command Palette (Ctrl+K)

- **State**: PLANNED / ROADMAP
- **Milestone**: Phase 10: Best-of-Every-Browser Core
- **Labels**: `enhancement, renderer, ux, phase-10`

---

## Overview

Implement a Raycast/Arc-grade universal Command Palette (Ctrl+K / Cmd+K) to jump across open tabs, history, bookmarks, browser actions, workspaces, and AI prompts without touching the mouse.

---

## Scope & Boundaries

### In Scope

- Fuzzy search across open tabs, closed tabs, bookmarks, history, and browser commands.
- Inline calculator, unit converter, and direct URL/search execution.
- Slash-command triggers (/ai, /burner, /split, /sleep, /workspace).
- Keyboard-first navigation with sub-16ms filter latency.

---

## Acceptance Criteria (Definition of Done)

- [ ] Palette opens in <30ms via Ctrl+K / Cmd+K.
- [ ] Fuzzy matching ranks open tabs and frequent commands accurately.
- [ ] All core browser actions are executable from the palette.
