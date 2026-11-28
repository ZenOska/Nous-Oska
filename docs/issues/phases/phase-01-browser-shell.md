# Phase 1: Browser Shell (Remaining PR-Sized Issues)

Granular PR-sized implementation issues for the remaining unresolved Phase 1 specs (#11–#12). Issues #1 and #3–#10 are already merged and closed.

---

### Issue #96: Implement main-process reload, hard-reload (cache bypass), and stop IPC handlers
- **Parent Epic:** #11
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, phase-1, mvp`
- **Target Files:** `src/main/navigation/reload.ts, src/preload/api.ts`
- **Acceptance Criteria:** Execute reload, reloadIgnoringCache, and stop on active WebContents with unit tests.

### Issue #97: Build dual-state Reload/Stop toolbar button & keyboard shortcut bindings
- **Parent Epic:** #11
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, phase-1, mvp`
- **Target Files:** `src/renderer/navigation/, src/renderer/app.ts`
- **Acceptance Criteria:** Toggle Reload/Stop icon on did-start-loading/did-finish-load; bind Ctrl+R, Ctrl+Shift+R, F5, Escape.

### Issue #98: Implement WebContentsView TabModel registry, bounds sync & view isolation
- **Parent Epic:** #12
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, phase-1, mvp`
- **Target Files:** `src/main/window/tab-view.ts, src/main/window/manager.ts`
- **Acceptance Criteria:** Isolate each tab in its own WebContentsView with clean resize bounds and lifecycle disposal.

