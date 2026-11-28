# Issue #93: Phase 11 : Innovation - Nous CLI & Local IDE/Terminal Bridge

- **State**: PLANNED / ROADMAP
- **Milestone**: Phase 11: Market-First Innovations
- **Labels**: `enhancement, main-process, developer-experience, phase-11`

---

## Overview

Ship a 
ous CLI & local UNIX-socket/named-pipe bridge so developers can open tabs, dump active tab Markdown, or pipe page content straight into terminal/IDE/AI workflows.

---

## Scope & Boundaries

### In Scope

- Local authenticated IPC socket/pipe server (disabled or opt-in by default).
- CLI commands: 
ous open, 
ous tabs, 
ous read <tabId>, 
ous clip.
- Clean HTML-to-Markdown conversion for active page.
- Token-authenticated local access only.

---

## Acceptance Criteria (Definition of Done)

- [ ] 
ous tabs lists open tabs and 
ous read outputs clean Markdown.
- [ ] Unauthenticated local processes cannot access the bridge.
- [ ] Works across Windows, macOS, and Linux.
