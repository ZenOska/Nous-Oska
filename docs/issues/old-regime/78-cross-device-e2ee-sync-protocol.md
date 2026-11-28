# Issue #78: Phase 10 : Core - Opt-In End-to-End Encrypted Sync (BYO Storage / P2P)

- **State**: PLANNED / ROADMAP
- **Milestone**: Phase 10: Best-of-Every-Browser Core
- **Labels**: `enhancement, main-process, security, phase-10`

---

## Overview

Design an opt-in, zero-knowledge E2EE sync protocol for bookmarks, workspaces, collections, and settings using user-owned WebDAV, S3, Git, or local P2P — no mandatory vendor account.

---

## Scope & Boundaries

### In Scope

- Client-side AES-256-GCM / XChaCha20-Poly1305 encryption with recovery phrase.
- Sync adapters: Local Folder/iCloud/OneDrive, WebDAV, and Git repo.
- CRDT/last-write-wins conflict resolution for bookmarks and collections.
- Manual & scheduled sync status indicator.

---

## Acceptance Criteria (Definition of Done)

- [ ] All synced payloads are encrypted before leaving the device.
- [ ] Sync works across two instances using a shared folder or WebDAV.
- [ ] Conflicts never silently drop bookmarks.
