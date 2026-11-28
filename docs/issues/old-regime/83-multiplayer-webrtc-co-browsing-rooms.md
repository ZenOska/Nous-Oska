# Issue #83: Phase 11 : Innovation - Zero-Account Multiplayer WebRTC Co-Browsing Rooms

- **State**: PLANNED / ROADMAP
- **Milestone**: Phase 11: Market-First Innovations
- **Labels**: `enhancement, main-process, renderer, phase-11`

---

## Overview

Enable instant peer-to-peer co-browsing rooms via shareable room link (WebRTC) with synced navigation, live cursors, and ephemeral ink annotations for pair-debugging or research — zero account required.

---

## Scope & Boundaries

### In Scope

- Generate ephemeral WebRTC room code / invite link.
- Sync active URL, scroll position (follow mode), and live multi-user cursors.
- Ephemeral canvas annotation layer for circling/highlighting elements on screen.
- Strict host/guest control toggle (view-only vs. co-navigate).

---

## Acceptance Criteria (Definition of Done)

- [ ] Two users can join a room and see synced scroll & cursors in real time.
- [ ] Host can revoke control or end room instantaneously.
- [ ] No central account or persistent tracking server required.
