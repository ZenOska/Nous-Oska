# Phase 2: Tab System (PR-Sized Issues)

Granular PR-sized implementation issues breaking down Phase 2 epics (#20–#26).

---

### Issue #99: Define TabState schema, TabRegistry store & main-to-renderer IPC sync
- **Parent Epic:** #20
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, shared, phase-2, mvp`
- **Target Files:** `src/shared/tabs.ts, src/main/tabs/registry.ts`
- **Acceptance Criteria:** Maintain ordered tab list, activeTabId, and emit atomic state diffs to renderer.

### Issue #100: Build responsive horizontal TabStrip component with overflow scrolling
- **Parent Epic:** #20
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ui, phase-2, mvp`
- **Target Files:** `src/renderer/tabs/tab-strip.tsx, src/renderer/styles.css`
- **Acceptance Criteria:** Render tab items with smooth horizontal overflow and new-tab (+) button.

### Issue #101: Implement drag-to-reorder tabs with optimistic UI & registry sync
- **Parent Epic:** #20
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, phase-2, mvp`
- **Target Files:** `src/renderer/tabs/tab-drag.ts`
- **Acceptance Criteria:** Allow dragging tabs to reorder; persist order in TabRegistry.

### Issue #102: Implement tab switching controller with WebContentsView Z-order/visibility swap
- **Parent Epic:** #21
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, phase-2, mvp`
- **Target Files:** `src/main/tabs/switcher.ts`
- **Acceptance Criteria:** Switch active WebContentsView in <16ms and restore focus to page or address bar.

### Issue #103: Sync address bar URL, security badge & back/forward state on tab switch
- **Parent Epic:** #21
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, phase-2, mvp`
- **Target Files:** `src/renderer/address-bar/, src/renderer/navigation/`
- **Acceptance Criteria:** Address bar and nav buttons immediately reflect the newly focused tab.

### Issue #104: Implement tab close lifecycle, WebContents disposal & adjacent-tab focus rule
- **Parent Epic:** #22
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, phase-2, mvp`
- **Target Files:** `src/main/tabs/closer.ts`
- **Acceptance Criteria:** Destroy WebContentsView cleanly on close and focus nearest active tab.

### Issue #105: Add Recently Closed Tab stack & Ctrl+Shift+T reopen last closed tab
- **Parent Epic:** #22
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, renderer, phase-2, mvp`
- **Target Files:** `src/main/tabs/closed-stack.ts`
- **Acceptance Criteria:** Store last 25 closed tab URLs/titles/scrolls and restore on Ctrl+Shift+T.

### Issue #106: Subscribe to page-title-updated & sanitize/truncate tab titles in UI
- **Parent Epic:** #23
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, renderer, phase-2, mvp`
- **Target Files:** `src/main/tabs/metadata.ts, src/renderer/tabs/`
- **Acceptance Criteria:** Update tab title live with fallback to hostname and tooltip on hover.

### Issue #107: Capture page-favicon-updated & build local in-memory/disk favicon cache
- **Parent Epic:** #24
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, storage, phase-2, mvp`
- **Target Files:** `src/main/tabs/favicon-cache.ts`
- **Acceptance Criteria:** Cache favicons per origin with safe fallback icon on offline/error.

### Issue #108: Render crisp tab favicons & audio-playing / muted badge indicator
- **Parent Epic:** #24
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ui, phase-2, mvp`
- **Target Files:** `src/renderer/tabs/tab-item.tsx`
- **Acceptance Criteria:** Show favicon, spinner during load, and clickable mute icon when audio plays.

### Issue #109: Track did-start-loading / did-stop-loading / did-fail-load progress state
- **Parent Epic:** #25
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, phase-2, mvp`
- **Target Files:** `src/main/navigation/progress.ts`
- **Acceptance Criteria:** Emit per-tab loading state and estimated progress percentage over IPC.

### Issue #110: Build top-edge slim progress bar & tab spinner loading indicator
- **Parent Epic:** #25
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ui, phase-2, mvp`
- **Target Files:** `src/renderer/tabs/loading-bar.tsx`
- **Acceptance Criteria:** Smooth animated loading indicator per tab and subtle progress bar under omnibox.

### Issue #111: Implement centralized KeyboardShortcutRegistry for tab & navigation bindings
- **Parent Epic:** #26
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, renderer, phase-2, mvp`
- **Target Files:** `src/main/shortcuts/registry.ts`
- **Acceptance Criteria:** Support Ctrl+T, Ctrl+W, Ctrl+Tab, Ctrl+Shift+Tab, Ctrl+1..9, Ctrl+L.

### Issue #112: Add Tab Context Menu (Duplicate, Pin, Mute, Close Others, Close to Right)
- **Parent Epic:** #26
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ui, phase-2, mvp`
- **Target Files:** `src/renderer/tabs/context-menu.ts`
- **Acceptance Criteria:** Right-click any tab for full tab lifecycle actions.

### Issue #113: Write Vitest unit & integration suite for TabRegistry, switcher, and closed stack
- **Parent Epic:** #20
- **State:** PLANNED / ROADMAP
- **Labels:** `testing, phase-2, mvp`
- **Target Files:** `tests/tabs/`
- **Acceptance Criteria:** Verify no state leaks, accurate focus fallback, and reopen ordering.

