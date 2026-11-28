# Issue #79: Phase 10 : Core - WCAG 2.2 AA Accessibility & Full Keyboard Navigation

- **State**: PLANNED / ROADMAP
- **Milestone**: Phase 10: Best-of-Every-Browser Core
- **Labels**: `enhancement, renderer, accessibility, phase-10`

---

## Overview

Ensure every Nous browser chrome surface (tabs, address bar, sidebar, modals, AI pane) meets WCAG 2.2 AA with full ARIA roles, focus rings, and screen-reader announcements.

---

## Scope & Boundaries

### In Scope

- Complete F6 / Tab landmark cycling across chrome regions.
- ARIA labels, live-regions for page load/downloads, and high-contrast theme support.
- Reduced-motion (prefers-reduced-motion) compliance across all animations.
- Automated axe-core accessibility checks in CI.

---

## Acceptance Criteria (Definition of Done)

- [ ] 100% of browser chrome controls are reachable and operable via keyboard.
- [ ] Automated axe-core audit reports 0 critical/serious violations.
- [ ] High-contrast mode preserves all focus indicators.
