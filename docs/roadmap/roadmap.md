# Nous Roadmap & MVP Specification

This document outlines the strategic roadmap, Minimum Viable Product (MVP) boundaries, and milestone division across all 12 phases of the **Nous Desktop Web Browser**.

Detailed technical specifications for every epic (`#1`â€“`#95`) and all **230 granular PR-sized implementation issues (`#96`â€“`#325`)** are cataloged in the [Issues Index](../issues/README.md).

---

## MVP Boundary & Phased Strategy

The Minimum Viable Product (MVP) targets a dependable, production-ready desktop browser capable of high-performance web navigation, strict context sandboxing, and modern multi-tab ergonomics:

- **Core MVP**: **Phase 1 (Browser Shell)** + **Phase 2 (Tab System)**
- **Extended MVP**: **Phase 3 (Browser Data: Persistent History & Bookmarks)**

```mermaid
graph LR
    P0["Phase 0: Foundation (Done)"] --> P1["Phase 1: Browser Shell (Active MVP)"]
    P1 --> P2["Phase 2: Tab System (MVP Part 2)"]
    P2 --> P3["Phase 3: Browser Data"]
    P3 --> P4["Phase 4: Modern UX"]
    P4 --> P5["Phase 5: Privacy & Security"]
    P5 --> P6["Phase 6: Advanced Workspaces"]
    P6 --> P7["Phase 7: AI Intelligence"]
    P7 --> P8["Phase 8: Hardening & Testing"]
    P8 --> P9["Phase 9: Production Release"]
```

---

## Milestone & Issue Mapping

| Milestone        | Phase Title                                                                                       | Status               | Issues                                                                                                                                                        |
| ---------------- | ------------------------------------------------------------------------------------------------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Milestone 1**  | [Phase 0: Foundation](https://github.com/ZenOska/Nous-Oska/milestone/1)                           | **Completed**        | [#1](../issues/old-regime/01-phase-0-set-up-repository-structure-and-development-workflow.md)                                                                            |
| **Milestone 2**  | [Phase 1: Browser Shell (MVP)](https://github.com/ZenOska/Nous-Oska/milestone/2)                  | **In Progress**      | [#3](../issues/old-regime/03-browser-shell-electron-application-runtime-main-process.md) through [#12](../issues/old-regime/12-browser-shell-tab-model-lifecycle-view-isolation.md) |
| **Milestone 3**  | [Phase 2: Tab System (MVP)](https://github.com/ZenOska/Nous-Oska/milestone/3)                     | **Planned / Active** | [#20](../issues/old-regime/20-tab-system-multiple-tabs.md) through [#26](../issues/old-regime/26-tab-system-keyboard-shortcuts.md)                                                  |
| **Milestone 4**  | [Phase 3: Browser Data](https://github.com/ZenOska/Nous-Oska/milestone/4)                         | **Planned**          | [#27](../issues/old-regime/27-browser-data-history.md) through [#31](../issues/old-regime/31-browser-data-preferences.md)                                                           |
| **Milestone 5**  | [Phase 4: Modern UX & Customization](https://github.com/ZenOska/Nous-Oska/milestone/5)            | **Planned**          | [#32](../issues/old-regime/32-ux-new-tab-page.md) through [#36](../issues/old-regime/36-ux-customization.md)                                                                        |
| **Milestone 6**  | [Phase 5: Privacy & Security Hardening](https://github.com/ZenOska/Nous-Oska/milestone/6)         | **Planned**          | [#37](../issues/old-regime/37-privacy-security-private-browsing.md) through [#42](../issues/old-regime/42-privacy-security-privacy-controls.md)                                     |
| **Milestone 7**  | [Phase 6: Advanced Workspace & Productivity](https://github.com/ZenOska/Nous-Oska/milestone/7)    | **Planned**          | [#43](../issues/old-regime/43-advanced-browser-workspaces.md) through [#47](../issues/old-regime/47-advanced-browser-session-manager.md)                                            |
| **Milestone 8**  | [Phase 7: AI & Semantic Intelligence](https://github.com/ZenOska/Nous-Oska/milestone/8)           | **Planned**          | [#48](../issues/old-regime/48-ai-sidebar.md) through [#52](../issues/old-regime/52-ai-local-llm-support.md)                                                                         |
| **Milestone 9**  | [Phase 8: Hardening & Performance Optimization](https://github.com/ZenOska/Nous-Oska/milestone/9) | **Planned**          | [#53](../issues/old-regime/53-testing-optimization-unit-tests.md) through [#57](../issues/old-regime/57-testing-optimization-performance-optimization.md)                           |
| **Milestone 10** | [Phase 9: Production Distribution & Release](https://github.com/ZenOska/Nous-Oska/milestone/10)   | **Planned**          | [#58](../issues/old-regime/58-release-windows.md) through [#63](../issues/old-regime/63-release-pipeline.md)                                                                        |
| **Milestone 11** | Phase 10: Best-of-Every-Browser Core                                                              | **Planned**          | [#64](../issues/old-regime/64-command-palette-quick-launcher.md) through [#79](../issues/old-regime/79-accessibility-screen-reader-high-contrast.md)                                |
| **Milestone 12** | Phase 11: Market-First Innovations                                                                | **Planned**          | [#80](../issues/old-regime/80-semantic-memory-graph-time-travel.md) through [#95](../issues/old-regime/95-telemetry-zero-proof-privacy-audit-panel.md)                              |

---

## Phase Breakdowns

### Phase 0 â€” Foundation _(Milestone 1: Completed)_

- [Repository Setup & Workflow](../issues/old-regime/01-phase-0-set-up-repository-structure-and-development-workflow.md)

### Phase 1 â€” Browser Shell _(Milestone 2: MVP Part 1)_

- [Electron Application Runtime & Main Process](../issues/old-regime/03-browser-shell-electron-application-runtime-main-process.md) (Closed)
- [Browser Window & Lifecycle Management](../issues/old-regime/04-browser-shell-browser-window-lifecycle-management.md) (Closed)
- [Renderer Process & DOM Structure](../issues/old-regime/05-browser-shell-renderer.md) (Closed)
- [Preload Script & Secure Context Bridge](../issues/old-regime/06-browser-shell-preload-script-secure-context-bridge.md) (Closed)
- [Address Bar Controller & Security Indicator](../issues/old-regime/07-browser-shell-address-bar-controller-security-indicator.md) (Closed)
- [URL Navigation Pipeline & Error Pages](../issues/old-regime/08-browser-shell-url-navigation-pipeline-error-pages.md) (Closed)
- [Back Navigation & History State Tracker](../issues/old-regime/09-browser-shell-back-navigation-history-state-tracker.md) (Closed)
- [Forward Navigation & Stack Branching](../issues/old-regime/10-browser-shell-forward-navigation-stack-branching.md) (Closed)
- [Page Reload, Cache Bypass & Stop Navigation](../issues/old-regime/11-browser-shell-page-reload-cache-bypass-stop-navigation.md) (Open)
- [Tab Model, Lifecycle & View Isolation](../issues/old-regime/12-browser-shell-tab-model-lifecycle-view-isolation.md) (Open)

### Phase 2 â€” Tab System _(Milestone 3: MVP Part 2)_

- [Multiple Tabs](../issues/old-regime/20-tab-system-multiple-tabs.md) (Open)
- [Tab Switching](../issues/old-regime/21-tab-system-tab-switching.md) (Open)
- [Tab Closing](../issues/old-regime/22-tab-system-tab-closing.md)
- [Tab Titles](../issues/old-regime/23-tab-system-tab-titles.md)
- [Favicons](../issues/old-regime/24-tab-system-favicons.md)
- [Loading Indicators](../issues/old-regime/25-tab-system-loading-indicators.md)
- [Keyboard Shortcuts](../issues/old-regime/26-tab-system-keyboard-shortcuts.md)

### Phase 3 â€” Browser Data _(Milestone 4)_

- [History](../issues/old-regime/27-browser-data-history.md)
- [Bookmarks](../issues/old-regime/28-browser-data-bookmarks.md)
- [Downloads](../issues/old-regime/29-browser-data-downloads.md)
- [Sessions](../issues/old-regime/30-browser-data-sessions.md)
- [Preferences](../issues/old-regime/31-browser-data-preferences.md)

### Phase 4 â€” Modern UX & Customization _(Milestone 5)_

- [New Tab Page](../issues/old-regime/32-ux-new-tab-page.md)
- [Settings](../issues/old-regime/33-ux-settings.md)
- [Themes](../issues/old-regime/34-ux-themes.md)
- [Context Menus](../issues/old-regime/35-ux-context-menus.md)
- [Customization](../issues/old-regime/36-ux-customization.md)

### Phase 5 â€” Privacy & Security _(Milestone 6)_

- [Private Browsing](../issues/old-regime/37-privacy-security-private-browsing.md)
- [Permissions](../issues/old-regime/38-privacy-security-permissions.md)
- [Cookies](../issues/old-regime/39-privacy-security-cookies.md)
- [Storage Controls](../issues/old-regime/40-privacy-security-storage-controls.md)
- [Security Indicators](../issues/old-regime/41-privacy-security-security-indicators.md)
- [Privacy Controls](../issues/old-regime/42-privacy-security-privacy-controls.md)

### Phase 6 â€” Advanced Browser _(Milestone 7)_

- [Workspaces](../issues/old-regime/43-advanced-browser-workspaces.md)
- [Tab Groups](../issues/old-regime/44-advanced-browser-tab-groups.md)
- [Split View](../issues/old-regime/45-advanced-browser-split-view.md)
- [Reading Mode](../issues/old-regime/46-advanced-browser-reading-mode.md)
- [Session Manager](../issues/old-regime/47-advanced-browser-session-manager.md)

### Phase 7 â€” AI _(Milestone 8)_

- [AI Sidebar](../issues/old-regime/48-ai-sidebar.md)
- [Page Summarization](../issues/old-regime/49-ai-page-summarization.md)
- [Page Q&A](../issues/old-regime/50-ai-page-q-a.md)
- [Smart Search](../issues/old-regime/51-ai-smart-search.md)
- [Local LLM Support](../issues/old-regime/52-ai-local-llm-support.md)

### Phase 8 â€” Testing & Optimization _(Milestone 9)_

- [Unit Tests](../issues/old-regime/53-testing-optimization-unit-tests.md)
- [Integration Tests](../issues/old-regime/54-testing-optimization-integration-tests.md)
- [End-to-End Tests](../issues/old-regime/55-testing-optimization-end-to-end-tests.md)
- [Security Testing](../issues/old-regime/56-testing-optimization-security-testing.md)
- [Performance Optimization](../issues/old-regime/57-testing-optimization-performance-optimization.md)

### Phase 9 â€” Release _(Milestone 10)_

- [Windows Distribution](../issues/old-regime/58-release-windows.md)
- [Linux Distribution](../issues/old-regime/59-release-linux.md)
- [macOS Distribution](../issues/old-regime/60-release-macos.md)
- [Installers](../issues/old-regime/61-release-installers.md)
- [Auto Updates](../issues/old-regime/62-release-auto-updates.md)
- [Release Pipeline](../issues/old-regime/63-release-pipeline.md)

### Phase 10 â€” Best-of-Every-Browser Core _(Milestone 11)_

- [Universal Command Palette (Ctrl+K)](../issues/old-regime/64-command-palette-quick-launcher.md)
- [Vertical Tabs & Collapsible Sidebar](../issues/old-regime/65-vertical-tabs-collapsible-sidebar.md)
- [Tab Hibernation & Memory Saver](../issues/old-regime/66-tab-hibernation-memory-saver.md)
- [Native Ad, Tracker & Fingerprint Blocker](../issues/old-regime/67-native-ad-tracker-fingerprint-blocker.md)
- [Glance / Peek Link Previews](../issues/old-regime/68-glance-peek-link-previews.md)
- [Unified Media Hub & Floating PiP](../issues/old-regime/69-picture-in-picture-media-hub.md)
- [Pinned Web Panels & Companion Side Apps](../issues/old-regime/70-web-panels-pinned-side-apps.md)
- [Smart Collections & Visual Web Clipper](../issues/old-regime/71-collections-visual-clipper.md)
- [Chrome MV3 Extension Compatibility](../issues/old-regime/72-chrome-mv3-extension-runtime.md)
- [PWA & Site-as-App Window Mode](../issues/old-regime/73-pwa-app-mode-installer.md)
- [Full-Page Screenshot & Annotation Studio](../issues/old-regime/74-builtin-screenshot-annotation-studio.md)
- [Local-First Credential & Passkey Vault](../issues/old-regime/75-password-passkey-vault-integration.md)
- [Opt-In Mouse Gestures & Radial Menu](../issues/old-regime/76-mouse-gestures-radial-menu.md)
- [Quick Dev Overlay & Network/JSON/JWT Inspector](../issues/old-regime/77-devtools-network-har-inspector.md)
- [Opt-In E2EE Sync (BYO Storage / P2P)](../issues/old-regime/78-cross-device-e2ee-sync-protocol.md)
- [WCAG 2.2 AA Accessibility & Keyboard Nav](../issues/old-regime/79-accessibility-screen-reader-high-contrast.md)

### Phase 11 â€” Market-First Innovations _(Milestone 12)_

- [Live Semantic Memory Graph & Time-Travel Recall](../issues/old-regime/80-semantic-memory-graph-time-travel.md)
- [Visual Research Trails (Breadcrumb Tree)](../issues/old-regime/81-research-trails-visual-breadcrumb-tree.md)
- [Tab-Decay Auto-Archiver & Daily Digest](../issues/old-regime/82-tab-decay-smart-digest-archiver.md)
- [Zero-Account Multiplayer WebRTC Co-Browsing](../issues/old-regime/83-multiplayer-webrtc-co-browsing-rooms.md)
- [Programmable Page Automations & Smart Flows](../issues/old-regime/84-programmable-page-automations-flows.md)
- [Page Lens: Persistent Live DOM/CSS Remix](../issues/old-regime/85-page-lens-live-dom-css-remix.md)
- [Multi-Tab AI Synthesis & Comparison Matrix](../issues/old-regime/86-multi-tab-ai-synthesis-compare.md)
- [One-Click Zero-Trust Burner Tabs](../issues/old-regime/87-zero-trust-burner-tabs.md)
- [Adaptive Focus Mode & Dopamine Shield](../issues/old-regime/88-adaptive-focus-dopamine-shield.md)
- [Background Page-Change Watcher & Diff Alerts](../issues/old-regime/89-live-page-diff-change-watcher.md)
- [Universal Dropzone Shelf](../issues/old-regime/90-universal-clipboard-dropzone-shelf.md)
- [1-Click Offline Single-File Snapshot Archive](../issues/old-regime/91-offline-first-snapshot-archive.md)
- [Local Context-Aware Form Copilot](../issues/old-regime/92-ai-form-copilot-structured-autofill.md)
- [Nous CLI & Local IDE/Terminal Bridge](../issues/old-regime/93-workspace-command-scripts-cli-bridge.md)
- [Local-First Voice Navigation & Dictation](../issues/old-regime/94-voice-whisper-local-command-mode.md)
- [Real-Time Privacy & Telemetry-Zero Audit HUD](../issues/old-regime/95-telemetry-zero-proof-privacy-audit-panel.md)

<!-- # Nous Roadmap

## Phase 0 â€” Foundation

- Repository setup
- Architecture
- Development environment
- Git workflow
- CI
- Documentation

## Phase 1 â€” Browser Shell

- Electron application
- Browser window
- Renderer
- Preload
- Address bar
- URL navigation
- Back
- Forward
- Reload
- New tab

## Phase 2 â€” Tab System

- Multiple tabs
- Tab switching
- Tab closing
- Tab titles
- Favicons
- Loading indicators
- Keyboard shortcuts

## Phase 3 â€” Browser Data

- History
- Bookmarks
- Downloads
- Sessions
- Preferences

## Phase 4 â€” UX

- New tab page
- Settings
- Themes
- Context menus
- Customization

## Phase 5 â€” Privacy & Security

- Private browsing
- Permissions
- Cookies
- Storage controls
- Security indicators
- Privacy controls

## Phase 6 â€” Advanced Browser

- Workspaces
- Tab groups
- Split view
- Reading mode
- Session manager

## Phase 7 â€” AI

- AI sidebar
- Page summarization
- Page Q&A
- Smart search
- Local LLM support

## Phase 8 â€” Testing & Optimization

- Unit tests
- Integration tests
- End-to-end tests
- Security testing
- Performance optimization

## Phase 9 â€” Release

- Windows
- Linux
- macOS
- Installers
- Auto updates
- Release pipeline -->

