# Issue #77: Phase 10 : Core - Quick Dev Overlay & Network/JSON/JWT Inspector

- **State**: PLANNED / ROADMAP
- **Milestone**: Phase 10: Best-of-Every-Browser Core
- **Labels**: `enhancement, renderer, developer-experience, phase-10`

---

## Overview

Add a lightweight developer HUD alongside Chromium DevTools for 1-click JSON prettifying, JWT decoding, cookie/storage quick-edit, and HAR export.

---

## Scope & Boundaries

### In Scope

- Auto-format raw pplication/json responses with collapsible tree & jq-like filter.
- Quick JWT/Base64 decoder in Dev Overlay.
- 1-click 'Copy as cURL / fetch' for failed or selected network requests.
- HAR export for bug reports.

---

## Acceptance Criteria (Definition of Done)

- [ ] JSON responses render in a fast searchable tree view.
- [ ] Copy as cURL reproduces headers and method accurately.
- [ ] Overlay adds zero overhead when closed.
