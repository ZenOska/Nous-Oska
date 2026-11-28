# Phase 6: Advanced Workspaces & Productivity (PR-Sized Issues)

Granular PR-sized implementation issues breaking down Phase 6 epics (#43–#47).

---

### Issue #164: Design Workspaces data model (name, icon, color, isolated session option, tabs)
- **Parent Epic:** #43
- **State:** PLANNED / ROADMAP
- **Labels:** `shared, main-process, phase-6`
- **Target Files:** `src/main/workspaces/store.ts`
- **Acceptance Criteria:** Persist named workspaces (Work, Personal, Research, Dev) in SQLite.

### Issue #165: Build Workspace Switcher rail & Ctrl+Alt+1..9 instant workspace switching
- **Parent Epic:** #43
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ui, phase-6`
- **Target Files:** `src/renderer/workspaces/switcher.tsx`
- **Acceptance Criteria:** Swap active tab strip & views smoothly between workspaces.

### Issue #166: Support Container / Profile-Isolated Workspaces (separate cookies per workspace)
- **Parent Epic:** #43
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, privacy, phase-6`
- **Target Files:** `src/main/workspaces/partitions.ts`
- **Acceptance Criteria:** Run Work and Personal logged into different accounts simultaneously.

### Issue #167: Implement Tab Groups data model (title, color, collapsed state, tabIds)
- **Parent Epic:** #44
- **State:** PLANNED / ROADMAP
- **Labels:** `shared, main-process, phase-6`
- **Target Files:** `src/main/tabs/groups.ts`
- **Acceptance Criteria:** Group related tabs with color pills and collapse/expand.

### Issue #168: Build Tab Group UI (collapse animation, group header menu, drag-into-group)
- **Parent Epic:** #44
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ui, phase-6`
- **Target Files:** `src/renderer/tabs/group-pill.tsx`
- **Acceptance Criteria:** Click group pill to collapse/expand; right-click to rename, recolor, or close group.

### Issue #169: Implement Split View layout manager for 2–4 concurrent WebContentsViews
- **Parent Epic:** #45
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, phase-6`
- **Target Files:** `src/main/window/split-view.ts`
- **Acceptance Criteria:** Calculate side-by-side or grid bounds with draggable divider.

### Issue #170: Build Split View toolbar controls, active-pane focus ring & swap/unsplit actions
- **Parent Epic:** #45
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ui, phase-6`
- **Target Files:** `src/renderer/chrome/split-controls.tsx`
- **Acceptance Criteria:** Drag tab to edge or press shortcut to open side-by-side Split View.

### Issue #171: Integrate Mozilla Readability / DOM article extractor for clean Reader Mode
- **Parent Epic:** #46
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, renderer, phase-6`
- **Target Files:** `src/main/reader/extractor.ts`
- **Acceptance Criteria:** Extract clean article HTML, author, reading time, and images.

### Issue #172: Build Reader Mode UI with typography controls (font, width, sepia/dark, TTS)
- **Parent Epic:** #46
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ui, phase-6`
- **Target Files:** `src/renderer/pages/reader.tsx`
- **Acceptance Criteria:** Distraction-free reading view with customizable font size and theme.

### Issue #173: Build named Session Manager (Save Current Window/Workspace as Snapshot)
- **Parent Epic:** #47
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, storage, phase-6`
- **Target Files:** `src/main/sessions/named-sessions.ts`
- **Acceptance Criteria:** Save, rename, and reopen full tab sets on demand.

### Issue #174: Build Session Manager drawer & export/import session JSON
- **Parent Epic:** #47
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ui, phase-6`
- **Target Files:** `src/renderer/sessions/drawer.tsx`
- **Acceptance Criteria:** Browse saved sessions, preview tab list, and restore into current or new window.

### Issue #175: Implement Cross-Window Tab Dragging & 'Move Tab to Workspace/New Window'
- **Parent Epic:** #43
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, renderer, phase-6`
- **Target Files:** `src/main/tabs/cross-window.ts`
- **Acceptance Criteria:** Detach tab into a new window or transfer live WebContentsView between windows.

### Issue #176: Add Smart Auto-Group Tabs by Domain or Topic
- **Parent Epic:** #44
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, renderer, phase-6`
- **Target Files:** `src/main/tabs/auto-group.ts`
- **Acceptance Criteria:** One-click organize messy tabs into color-coded groups.

### Issue #177: Add Synced Scroll option for Split View (compare docs/diffs side-by-side)
- **Parent Epic:** #45
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, main-process, phase-6`
- **Target Files:** `src/main/window/split-sync-scroll.ts`
- **Acceptance Criteria:** Toggle synchronized scrolling between split panes.

### Issue #178: Write Phase 6 integration tests for Workspaces, Tab Groups, Split View & Reader
- **Parent Epic:** #43
- **State:** PLANNED / ROADMAP
- **Labels:** `testing, phase-6`
- **Target Files:** `tests/advanced/`
- **Acceptance Criteria:** Verify workspace partition isolation and split-view bounds math.

