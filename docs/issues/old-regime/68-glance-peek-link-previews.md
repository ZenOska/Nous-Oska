# Issue #68: Phase 10 : Core - Glance / Peek Link Preview Overlay

- **State**: PLANNED / ROADMAP
- **Milestone**: Phase 10: Best-of-Every-Browser Core
- **Labels**: `enhancement, renderer, main-process, phase-10`

---

## Overview

Implement Arc/Safari-style Glance/Peek overlays (Shift+Click or Alt+Click) to preview links in a floating modal WebContentsView without polluting the tab strip.

---

## Scope & Boundaries

### In Scope

- Intercept Shift+Click / Alt+Click to open target URL in a centered Peek overlay.
- One-click 'Expand to Full Tab' or Escape to dismiss.
- Isolated navigation stack inside the Peek modal.
- Smooth backdrop blur and keyboard dismiss.

---

## Acceptance Criteria (Definition of Done)

- [ ] Peek overlay loads links without creating a permanent tab.
- [ ] Expanding promotes the live WebContentsView into a normal tab without reload.
- [ ] Dismissing destroys the temporary view cleanly.
