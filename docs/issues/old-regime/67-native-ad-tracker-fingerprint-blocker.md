# Issue #67: Phase 10 : Core - Native Ad, Tracker & Fingerprint Blocker

- **State**: PLANNED / ROADMAP
- **Milestone**: Phase 10: Best-of-Every-Browser Core
- **Labels**: `enhancement, main-process, privacy, phase-10`

---

## Overview

Integrate a Brave-style native network-level ad, tracker, CNAME-cloaking, and canvas/audio fingerprint blocker in the main process — zero crypto/rewards bloat and zero extension overhead.

---

## Scope & Boundaries

### In Scope

- EasyList / EasyPrivacy filter engine running in session.webRequest / protocol layer.
- Cosmetic element hiding injection for leftover ad containers.
- Fingerprint randomization/mitigation for Canvas, WebGL, AudioContext, and User-Agent.
- Per-site Shields toggle with live blocked-request counter.

---

## Acceptance Criteria (Definition of Done)

- [ ] Blocks standard ad and tracker domains before network dispatch.
- [ ] Per-site toggle disables/enables shields and reloads cleanly.
- [ ] Zero measurable page-load regression on benchmark sites.
