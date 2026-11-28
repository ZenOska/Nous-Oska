# Phase 1: Browser Shell (MVP)

Complete mapping of **Phase 0 (Foundation)** and **Phase 1 (Browser Shell)** against the legacy specifications in [`../old-regime/`](../old-regime/) and live GitHub issues/PRs.

## Architecture Overview

```mermaid
flowchart LR
    Renderer["Renderer Chrome (Toolbar, AddressBar, TabManager)"] -->|"Validated IPC (Preload)"| MainNav["NavigationController (Main)"]
    MainNav -->|"loadURL / reload / stop / history"| WebContents["Isolated WebContentsView (TabViewRegistry)"]
    WebContents -->|"did-start-loading / did-finish-load / did-fail-load"| MainNav
    MainNav -->|"navigation:stateChange & capabilities"| Renderer
```

## Phase 0 & Phase 1 Issue Mapping

| GitHub Issue | Legacy Spec | Title | Status | PR |
| :---: | :--- | :--- | :---: | :---: |
| `#1` | [01-phase-0-set-up-repository-structure-and-development-workflow.md](../old-regime/01-phase-0-set-up-repository-structure-and-development-workflow.md) | Phase 0 - Set up repository structure and development workflow | CLOSED | Merged |
| `#3` | [03-browser-shell-electron-application-runtime-main-process.md](../old-regime/03-browser-shell-electron-application-runtime-main-process.md) | Phase 1 : Browser Shell - Electron Application Runtime & Main Process | CLOSED | `#13` |
| `#4` | [04-browser-shell-browser-window-lifecycle-management.md](../old-regime/04-browser-shell-browser-window-lifecycle-management.md) | Phase 1 : Browser Shell - Browser Window & Lifecycle Management | CLOSED | `#14` |
| `#5` | [05-browser-shell-renderer.md](../old-regime/05-browser-shell-renderer.md) | Phase 1 : Browser Shell - Renderer | CLOSED | `#15` |
| `#6` | [06-browser-shell-preload-script-secure-context-bridge.md](../old-regime/06-browser-shell-preload-script-secure-context-bridge.md) | Phase 1 : Browser Shell - Preload Script & Secure Context Bridge | CLOSED | `#16` |
| `#7` | [07-browser-shell-address-bar-controller-security-indicator.md](../old-regime/07-browser-shell-address-bar-controller-security-indicator.md) | Phase 1 : Browser Shell - Address Bar Controller & Security Indicator | CLOSED | `#17` |
| `#8` | [08-browser-shell-url-navigation-pipeline-error-pages.md](../old-regime/08-browser-shell-url-navigation-pipeline-error-pages.md) | Phase 1 : Browser Shell - URL Navigation Pipeline & Error Pages | CLOSED | `#18` |
| `#9` | [09-browser-shell-back-navigation-history-state-tracker.md](../old-regime/09-browser-shell-back-navigation-history-state-tracker.md) | Phase 1 : Browser Shell - Back Navigation & History State Tracker | CLOSED | `#19` |
| `#10` | [10-browser-shell-forward-navigation-stack-branching.md](../old-regime/10-browser-shell-forward-navigation-stack-branching.md) | Phase 1 : Browser Shell - Forward Navigation & Stack Branching | CLOSED | `#22` |
| `#11` | [11-browser-shell-page-reload-cache-bypass-stop-navigation.md](../old-regime/11-browser-shell-page-reload-cache-bypass-stop-navigation.md) | Phase 1 : Browser Shell - Page Reload, Cache Bypass & Stop Navigation | OPEN (PR Open) | `#25` |
| `#12` | [12-browser-shell-tab-model-lifecycle-view-isolation.md](../old-regime/12-browser-shell-tab-model-lifecycle-view-isolation.md) | Phase 1 : Browser Shell - Tab Model, Lifecycle & View Isolation | OPEN (PR Open) | `#26` |

---

## Remaining Phase 1 Implementation Deliverables

### Implement main-process reload, hard-reload (cache bypass), and stop IPC handlers
- **Parent Issue:** `#11` (PR `#25`)
- **Labels:** `type/feature, area/main-process, area/preload, phase/1-browser-shell, scope/mvp`
- **Target Files:** `src/main/navigation/controller.ts, src/main/navigation/types.ts, src/preload/api.ts`
- **Acceptance Criteria:** Execute `reload`, `reloadIgnoringCache`, and `stop` on active `WebContents` with unit tests.

### Build dual-state Reload/Stop toolbar button & keyboard shortcut bindings
- **Parent Issue:** `#11` (PR `#25`)
- **Labels:** `type/feature, area/renderer, phase/1-browser-shell, scope/mvp`
- **Target Files:** `src/renderer/navigation/reload-controller.ts, src/renderer/app.ts`
- **Acceptance Criteria:** Toggle Reload/Stop icon on `did-start-loading`/`did-finish-load`; bind `Ctrl+R`, `Ctrl+Shift+R`, `F5`, `Escape`.

### Implement WebContentsView TabModel registry, bounds sync & view isolation
- **Parent Issue:** `#12` (PR `#26`)
- **Labels:** `type/feature, area/main-process, area/renderer, phase/1-browser-shell, scope/mvp`
- **Target Files:** `src/main/window/tab-view.ts, src/renderer/tabs/tab-manager.ts`
- **Acceptance Criteria:** Isolate each tab in its own `WebContentsView` with clean resize bounds, adjacent-tab closure focus, and lifecycle disposal.
