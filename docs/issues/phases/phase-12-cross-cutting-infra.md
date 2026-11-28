# Cross-Cutting Infrastructure & Architecture (PR-Sized Issues)

Shared foundational PR-sized issues supporting Phases 2–11 (typed IPC, unified SQLite layer, error telemetry-zero logging, and state management).

---

### Issue #311: Establish centralized Typed IPC Channel Registry & Zod payload validator
- **Parent Epic:** Infra
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, preload, architecture`
- **Target Files:** `src/shared/ipc-channels.ts, src/main/ipc/router.ts`
- **Acceptance Criteria:** Single source of truth for all main<->renderer IPC contracts.

### Issue #312: Implement structured local-only Rotating File Logger (zero external crash uploads)
- **Parent Epic:** Infra
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, architecture`
- **Target Files:** `src/main/logging/logger.ts`
- **Acceptance Criteria:** Diagnostic logs stay 100% local with PII/URL redaction.

### Issue #313: Set up Zustand renderer state slices with IPC hydration & optimistic updates
- **Parent Epic:** Infra
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, architecture`
- **Target Files:** `src/renderer/store/`
- **Acceptance Criteria:** Clean separation of tabs, workspaces, shields, AI, and settings state.

### Issue #314: Implement unified SQLite connection pool & backup/export-all-data utility
- **Parent Epic:** Infra
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, storage`
- **Target Files:** `src/main/storage/backup.ts`
- **Acceptance Criteria:** 1-click full local profile backup & restore.

### Issue #315: Build Window State & Multi-Monitor Bounds persistence manager
- **Parent Epic:** Infra
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, window`
- **Target Files:** `src/main/window/bounds.ts`
- **Acceptance Criteria:** Handle DPI scaling and disconnected monitors gracefully.

### Issue #316: Implement Chromium GPU/WebGPU feature-detection & safe software fallback
- **Parent Epic:** Infra
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, performance`
- **Target Files:** `src/main/runtime/gpu.ts`
- **Acceptance Criteria:** Prevent black-screen issues on problematic Linux/Windows drivers.

### Issue #317: Build internal nous://* custom protocol router (settings, history, bookmarks, newtab)
- **Parent Epic:** Infra
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, navigation`
- **Target Files:** `src/main/navigation/nous-protocol.ts`
- **Acceptance Criteria:** Serve internal pages securely without exposing file://.

### Issue #318: Implement WebContents crash/unresponsive handler with 1-click Tab Reload
- **Parent Epic:** Infra
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, renderer`
- **Target Files:** `src/main/tabs/crash-handler.ts`
- **Acceptance Criteria:** Friendly 'Tab Crashed' recovery page without crashing whole browser.

### Issue #319: Add Internationalization (i18n) framework & locale bundle loader
- **Parent Epic:** Infra
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ux`
- **Target Files:** `src/shared/i18n/`
- **Acceptance Criteria:** Externalize all UI strings for community translations.

### Issue #320: Create Iconography & Design System token package (Tailwind + Radix/Lucide)
- **Parent Epic:** Infra
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ui`
- **Target Files:** `src/renderer/design-system/`
- **Acceptance Criteria:** Consistent typography, spacing, and accessible primitives.

### Issue #321: Implement Power/Battery Saver detector (throttle timers & animations on battery)
- **Parent Epic:** Infra
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, performance`
- **Target Files:** `src/main/runtime/power.ts`
- **Acceptance Criteria:** Extend laptop battery life automatically.

### Issue #322: Build Developer Diagnostic Page (nous://internals) for memory, IPC & shields debug
- **Parent Epic:** Infra
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, developer-experience`
- **Target Files:** `src/renderer/pages/internals.tsx`
- **Acceptance Criteria:** Inspect live processes, partitions, and filter stats.

### Issue #323: Set up monorepo workspace package boundaries (shared, cli, shields, ai-core)
- **Parent Epic:** Infra
- **State:** PLANNED / ROADMAP
- **Labels:** `architecture, build`
- **Target Files:** `pnpm-workspace.yaml`
- **Acceptance Criteria:** Keep main/renderer/CLI cleanly decoupled.

### Issue #324: Add automated PR size, license-header & dead-code check in GitHub Actions
- **Parent Epic:** Infra
- **State:** PLANNED / ROADMAP
- **Labels:** `ci, architecture`
- **Target Files:** `.github/workflows/ci.yml`
- **Acceptance Criteria:** Maintain code quality as contributor count grows.

### Issue #325: Write architecture decision records (ADRs) for Electron WebContentsView, SQLite & AI
- **Parent Epic:** Infra
- **State:** PLANNED / ROADMAP
- **Labels:** `documentation, architecture`
- **Target Files:** `docs/adr/`
- **Acceptance Criteria:** Document core engineering trade-offs clearly.

