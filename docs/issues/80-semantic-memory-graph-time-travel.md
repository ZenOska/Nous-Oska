# Issue #80: Phase 11 : Innovation - Live Semantic Memory Graph & Time-Travel Recall

- **State**: PLANNED / ROADMAP
- **Milestone**: Phase 11: Market-First Innovations
- **Labels**: `enhancement, ai, storage, phase-11`

---

## Overview

Build a local-only semantic memory index of pages you've read and highlighted so you can recall any page by concept (e.g. 'that Rust async diagram from Tuesday') and jump to the exact scroll position.

---

## Scope & Boundaries

### In Scope

- Opt-in local text chunking + local embeddings (Ollama/ONNX) stored in SQLite-vec.
- Privacy exclusion rules (private tabs, banking/auth domains, pause button).
- Natural-language recall UI in Command Palette & Sidebar.
- Stores scroll offset & heading anchor to jump directly to the remembered section.

---

## Acceptance Criteria (Definition of Done)

- [ ] Semantic query finds relevant previously visited pages even without exact keywords.
- [ ] Clicking a result opens the URL and scrolls to the matched section.
- [ ] Private tabs and excluded domains are never indexed.
