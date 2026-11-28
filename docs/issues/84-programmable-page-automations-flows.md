# Issue #84: Phase 11 : Innovation - Programmable Page Automations & Smart Flows

- **State**: PLANNED / ROADMAP
- **Milestone**: Phase 11: Market-First Innovations
- **Labels**: `enhancement, main-process, ai, phase-11`

---

## Overview

Let users record or describe multi-step web workflows (e.g. 'extract table from these tabs to CSV' or 'check status & notify') and pin them as 1-click sidebar macros.

---

## Scope & Boundaries

### In Scope

- Action recorder (click, type, extract CSS/XPath, wait) + natural-language flow generator.
- Sandboxed flow runner with step-by-step live preview and pause/abort.
- Export extracted data directly to Clipboard, CSV, JSON, or Markdown.
- Explicit user confirmation before any state-mutating form submission.

---

## Acceptance Criteria (Definition of Done)

- [ ] Recorded flows replay reliably across page reloads.
- [ ] Data extraction outputs valid CSV/JSON/Markdown.
- [ ] Destructive or submit actions always prompt for confirmation.
