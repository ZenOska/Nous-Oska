# Phase 8: Testing, Security Audit & Optimization (PR-Sized Issues)

Granular PR-sized implementation issues breaking down Phase 8 epics (#53–#57).

---

### Issue #199: Enforce 80%+ Vitest unit test coverage across main, preload & renderer
- **Parent Epic:** #53
- **State:** PLANNED / ROADMAP
- **Labels:** `testing, phase-8`
- **Target Files:** `vitest.config.ts, tests/unit/`
- **Acceptance Criteria:** Configure coverage thresholds in CI.

### Issue #200: Add preload IPC contract fuzz/schema validation tests
- **Parent Epic:** #53
- **State:** PLANNED / ROADMAP
- **Labels:** `testing, security, phase-8`
- **Target Files:** `tests/unit/preload-ipc.test.ts`
- **Acceptance Criteria:** Verify malformed payloads are rejected at preload boundary.

### Issue #201: Build IPC integration test harness spinning up real Electron main process
- **Parent Epic:** #54
- **State:** PLANNED / ROADMAP
- **Labels:** `testing, phase-8`
- **Target Files:** `tests/integration/`
- **Acceptance Criteria:** Test window, tab, history, bookmark, and download IPC flows.

### Issue #202: Add SQLite migration upgrade/downgrade & corruption-recovery tests
- **Parent Epic:** #54
- **State:** PLANNED / ROADMAP
- **Labels:** `testing, storage, phase-8`
- **Target Files:** `tests/integration/db-migrations.test.ts`
- **Acceptance Criteria:** Ensure schema upgrades never lose user data.

### Issue #203: Set up Playwright Electron E2E test runner in GitHub Actions
- **Parent Epic:** #55
- **State:** PLANNED / ROADMAP
- **Labels:** `testing, ci, phase-8`
- **Target Files:** `tests/e2e/playwright.config.ts`
- **Acceptance Criteria:** Run headless Electron E2E on Linux/Windows/macOS.

### Issue #204: Write E2E journeys for multi-tab navigation, split-view, bookmarks & private mode
- **Parent Epic:** #55
- **State:** PLANNED / ROADMAP
- **Labels:** `testing, phase-8`
- **Target Files:** `tests/e2e/journeys/`
- **Acceptance Criteria:** Verify end-to-end user flows.

### Issue #205: Run Electron Electronegativity / CSP / ASAR integrity security audit
- **Parent Epic:** #56
- **State:** PLANNED / ROADMAP
- **Labels:** `security, phase-8`
- **Target Files:** `scripts/security-audit.ts`
- **Acceptance Criteria:** Verify zero insecure webPreferences, enable ASAR integrity & fuses.

### Issue #206: Enable Electron Fuses (RunAsNode=false, CookieEncryption=true, NodeCliInspect=false)
- **Parent Epic:** #56
- **State:** PLANNED / ROADMAP
- **Labels:** `security, build, phase-8`
- **Target Files:** `scripts/configure-fuses.ts`
- **Acceptance Criteria:** Harden production binary against runtime tampering.

### Issue #207: Audit all external URL & deep-link handlers for command-injection / XSS
- **Parent Epic:** #56
- **State:** PLANNED / ROADMAP
- **Labels:** `security, phase-8`
- **Target Files:** `tests/security/protocol-fuzz.test.ts`
- **Acceptance Criteria:** Fuzz custom protocol and shell.openExternal calls.

### Issue #208: Profile & optimize cold startup time (<800ms to interactive window)
- **Parent Epic:** #57
- **State:** PLANNED / ROADMAP
- **Labels:** `performance, phase-8`
- **Target Files:** `scripts/bench-startup.ts`
- **Acceptance Criteria:** Lazy-load non-critical modules and defer background indexes.

### Issue #209: Optimize renderer bundle splitting & virtualize large tab/history lists
- **Parent Epic:** #57
- **State:** PLANNED / ROADMAP
- **Labels:** `performance, renderer, phase-8`
- **Target Files:** `src/renderer/`
- **Acceptance Criteria:** Keep renderer heap lean even with 200+ tabs or 50k history rows.

### Issue #210: Implement memory pressure monitor & automatic aggressive tab sleep trigger
- **Parent Epic:** #57
- **State:** PLANNED / ROADMAP
- **Labels:** `performance, main-process, phase-8`
- **Target Files:** `src/main/performance/memory-guard.ts`
- **Acceptance Criteria:** Auto-hibernate idle background tabs when system RAM exceeds threshold.

### Issue #211: Add V8 code-caching & preload script bundle minification
- **Parent Epic:** #57
- **State:** PLANNED / ROADMAP
- **Labels:** `performance, build, phase-8`
- **Target Files:** `vite.config.ts`
- **Acceptance Criteria:** Speed up preload/renderer initialization.

### Issue #212: Add automated memory-leak soak test (open/close 100 tabs, assert RSS plateau)
- **Parent Epic:** #55
- **State:** PLANNED / ROADMAP
- **Labels:** `testing, performance, phase-8`
- **Target Files:** `tests/e2e/leak-soak.test.ts`
- **Acceptance Criteria:** Confirm WebContentsView disposal leaves no leaked listeners.

