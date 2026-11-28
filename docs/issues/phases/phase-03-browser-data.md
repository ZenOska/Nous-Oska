# Phase 3: Browser Data (PR-Sized Issues)

Granular PR-sized implementation issues breaking down Phase 3 epics (#27–#31).

---

### Issue #114: Design SQLite browser-data schema & versioned migration runner
- **Parent Epic:** #27
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, storage, phase-3`
- **Target Files:** `src/main/storage/db.ts, src/main/storage/migrations/`
- **Acceptance Criteria:** Initialize better-sqlite3/libsql in userData with WAL mode and migration runner.

### Issue #115: Implement async History write queue on did-finish-load & title update
- **Parent Epic:** #27
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, storage, phase-3`
- **Target Files:** `src/main/history/writer.ts`
- **Acceptance Criteria:** Record URL, title, visit timestamp, and transition type without blocking UI.

### Issue #116: Build FTS5 full-text History search API & retention/clear-range service
- **Parent Epic:** #27
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, storage, phase-3`
- **Target Files:** `src/main/history/query.ts`
- **Acceptance Criteria:** Sub-50ms FTS5 search over URL/title + delete single/range/domain.

### Issue #117: Build History Manager page (nous://history) with date grouping & search
- **Parent Epic:** #27
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ui, phase-3`
- **Target Files:** `src/renderer/pages/history.tsx`
- **Acceptance Criteria:** Grouped timeline, instant search, bulk delete, and clear browsing data modal.

### Issue #118: Implement Bookmarks tree schema (folders, ordering, tags, favicons)
- **Parent Epic:** #28
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, storage, phase-3`
- **Target Files:** `src/main/bookmarks/store.ts`
- **Acceptance Criteria:** CRUD operations for nested folders and bookmark items in SQLite.

### Issue #119: Build Bookmarks Bar & One-Click Omnibox Star Toggle (Ctrl+D)
- **Parent Epic:** #28
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ui, phase-3`
- **Target Files:** `src/renderer/bookmarks/bar.tsx`
- **Acceptance Criteria:** Star icon in address bar + collapsible bookmarks bar with drag-reorder.

### Issue #120: Build Bookmarks Manager (nous://bookmarks) & Netscape HTML/JSON import/export
- **Parent Epic:** #28
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, main-process, phase-3`
- **Target Files:** `src/renderer/pages/bookmarks.tsx, src/main/bookmarks/import-export.ts`
- **Acceptance Criteria:** Import Chrome/Firefox/Edge HTML bookmarks and export cleanly.

### Issue #121: Hook Electron session will-download event into DownloadManager queue
- **Parent Epic:** #29
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, phase-3`
- **Target Files:** `src/main/downloads/manager.ts`
- **Acceptance Criteria:** Track filename, bytes received, total bytes, speed, and MIME type.

### Issue #122: Support download pause, resume, cancel, retry & SHA-256 verification
- **Parent Epic:** #29
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, phase-3`
- **Target Files:** `src/main/downloads/controller.ts`
- **Acceptance Criteria:** Full DownloadItem lifecycle controls + optional checksum display.

### Issue #123: Build compact Download Popover & Downloads Manager page (nous://downloads)
- **Parent Epic:** #29
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ui, phase-3`
- **Target Files:** `src/renderer/downloads/, src/renderer/pages/downloads.tsx`
- **Acceptance Criteria:** Live progress ring in toolbar + open file / show in folder actions.

### Issue #124: Implement atomic SessionSnapshot serializer (windows, tabs, pinned, scroll)
- **Parent Epic:** #30
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, storage, phase-3`
- **Target Files:** `src/main/sessions/snapshot.ts`
- **Acceptance Criteria:** Debounced write of active workspace/tab state to disk.

### Issue #125: Implement crash detection & graceful 'Restore Previous Session' prompt
- **Parent Epic:** #30
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, renderer, phase-3`
- **Target Files:** `src/main/sessions/recovery.ts`
- **Acceptance Criteria:** Detect unclean shutdown lockfile and offer selective tab restore.

### Issue #126: Define typed PreferencesSchema with Zod validation & defaults
- **Parent Epic:** #31
- **State:** PLANNED / ROADMAP
- **Labels:** `shared, main-process, phase-3`
- **Target Files:** `src/shared/preferences.ts, src/main/preferences/store.ts`
- **Acceptance Criteria:** Type-safe settings store for search engine, startup behavior, privacy, and UI.

### Issue #127: Implement live Preferences IPC broadcast so open views react immediately
- **Parent Epic:** #31
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, preload, phase-3`
- **Target Files:** `src/main/preferences/sync.ts`
- **Acceptance Criteria:** Changes to theme, zoom, or search engine propagate without restart.

### Issue #128: Add Omnibox unified autocomplete (History + Bookmarks + Open Tabs + Search)
- **Parent Epic:** #27
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, main-process, phase-3`
- **Target Files:** `src/renderer/address-bar/autocomplete.ts`
- **Acceptance Criteria:** Rank open tabs, bookmarks, and history matches with keyboard selection.

### Issue #129: Support custom Search Engine registry (DuckDuckGo, Kagi, Google, Brave, Bangs)
- **Parent Epic:** #31
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, renderer, phase-3`
- **Target Files:** `src/main/search/engines.ts`
- **Acceptance Criteria:** User-selectable default engine plus !bang / keyword shortcuts.

### Issue #130: Add Default Browser registration & OS protocol handler (http/https/html)
- **Parent Epic:** #27
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, os-integration, phase-3`
- **Target Files:** `src/main/os/protocol.ts`
- **Acceptance Criteria:** Handle external links and allow setting Nous as default browser.

### Issue #131: Write Phase 3 storage, FTS5 history, bookmark import & session recovery tests
- **Parent Epic:** #27
- **State:** PLANNED / ROADMAP
- **Labels:** `testing, phase-3`
- **Target Files:** `tests/storage/`
- **Acceptance Criteria:** Full Vitest coverage for SQLite migrations, FTS5 queries, and crash recovery.

