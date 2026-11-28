# Nous Roadmap & MVP Specification

This document outlines the strategic roadmap, Minimum Viable Product (MVP) boundaries, and milestone division across all 12 phases of the **Nous Desktop Web Browser**.

Detailed technical specifications for every epic (`#1`–`#95`) and all **230 granular PR-sized implementation issues (`#96`–`#325`)** are cataloged in the [Issues Index](../issues/README.md).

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
| **Milestone 1**  | [Phase 0: Foundation](https://github.com/ZenOska/Nous-Oska/milestone/1)                           | **Completed**        | [#1](../issues/01-phase-0-set-up-repository-structure-and-development-workflow.md)                                                                            |
| **Milestone 2**  | [Phase 1: Browser Shell (MVP)](https://github.com/ZenOska/Nous-Oska/milestone/2)                  | **In Progress**      | [#3](../issues/03-browser-shell-electron-application-runtime-main-process.md) through [#12](../issues/12-browser-shell-tab-model-lifecycle-view-isolation.md) |
| **Milestone 3**  | [Phase 2: Tab System (MVP)](https://github.com/ZenOska/Nous-Oska/milestone/3)                     | **Planned / Active** | [#20](../issues/20-tab-system-multiple-tabs.md) through [#26](../issues/26-tab-system-keyboard-shortcuts.md)                                                  |
| **Milestone 4**  | [Phase 3: Browser Data](https://github.com/ZenOska/Nous-Oska/milestone/4)                         | **Planned**          | [#27](../issues/27-browser-data-history.md) through [#31](../issues/31-browser-data-preferences.md)                                                           |
| **Milestone 5**  | [Phase 4: Modern UX & Customization](https://github.com/ZenOska/Nous-Oska/milestone/5)            | **Planned**          | [#32](../issues/32-ux-new-tab-page.md) through [#36](../issues/36-ux-customization.md)                                                                        |
| **Milestone 6**  | [Phase 5: Privacy & Security Hardening](https://github.com/ZenOska/Nous-Oska/milestone/6)         | **Planned**          | [#37](../issues/37-privacy-security-private-browsing.md) through [#42](../issues/42-privacy-security-privacy-controls.md)                                     |
| **Milestone 7**  | [Phase 6: Advanced Workspace & Productivity](https://github.com/ZenOska/Nous-Oska/milestone/7)    | **Planned**          | [#43](../issues/43-advanced-browser-workspaces.md) through [#47](../issues/47-advanced-browser-session-manager.md)                                            |
| **Milestone 8**  | [Phase 7: AI & Semantic Intelligence](https://github.com/ZenOska/Nous-Oska/milestone/8)           | **Planned**          | [#48](../issues/48-ai-sidebar.md) through [#52](../issues/52-ai-local-llm-support.md)                                                                         |
| **Milestone 9**  | [Phase 8: Hardening & Performance Optimization](https://github.com/ZenOska/Nous-Oska/milestone/9) | **Planned**          | [#53](../issues/53-testing-optimization-unit-tests.md) through [#57](../issues/57-testing-optimization-performance-optimization.md)                           |
| **Milestone 10** | [Phase 9: Production Distribution & Release](https://github.com/ZenOska/Nous-Oska/milestone/10)   | **Planned**          | [#58](../issues/58-release-windows.md) through [#63](../issues/63-release-pipeline.md)                                                                        |
| **Milestone 11** | Phase 10: Best-of-Every-Browser Core                                                              | **Planned**          | [#64](../issues/64-command-palette-quick-launcher.md) through [#79](../issues/79-accessibility-screen-reader-high-contrast.md)                                |
| **Milestone 12** | Phase 11: Market-First Innovations                                                                | **Planned**          | [#80](../issues/80-semantic-memory-graph-time-travel.md) through [#95](../issues/95-telemetry-zero-proof-privacy-audit-panel.md)                              |

---

## Phase Breakdowns

### Phase 0 — Foundation _(Milestone 1: Completed)_

- [Repository Setup & Workflow](../issues/01-phase-0-set-up-repository-structure-and-development-workflow.md)

### Phase 1 — Browser Shell _(Milestone 2: MVP Part 1)_

- [Electron Application Runtime & Main Process](../issues/03-browser-shell-electron-application-runtime-main-process.md) (Closed)
- [Browser Window & Lifecycle Management](../issues/04-browser-shell-browser-window-lifecycle-management.md) (Closed)
- [Renderer Process & DOM Structure](../issues/05-browser-shell-renderer.md) (Closed)
- [Preload Script & Secure Context Bridge](../issues/06-browser-shell-preload-script-secure-context-bridge.md) (Closed)
- [Address Bar Controller & Security Indicator](../issues/07-browser-shell-address-bar-controller-security-indicator.md) (Closed)
- [URL Navigation Pipeline & Error Pages](../issues/08-browser-shell-url-navigation-pipeline-error-pages.md) (Closed)
- [Back Navigation & History State Tracker](../issues/09-browser-shell-back-navigation-history-state-tracker.md) (Closed)
- [Forward Navigation & Stack Branching](../issues/10-browser-shell-forward-navigation-stack-branching.md) (Closed)
- [Page Reload, Cache Bypass & Stop Navigation](../issues/11-browser-shell-page-reload-cache-bypass-stop-navigation.md) (Open)
- [Tab Model, Lifecycle & View Isolation](../issues/12-browser-shell-tab-model-lifecycle-view-isolation.md) (Open)

### Phase 2 — Tab System _(Milestone 3: MVP Part 2)_

- [Multiple Tabs](../issues/20-tab-system-multiple-tabs.md) (Open)
- [Tab Switching](../issues/21-tab-system-tab-switching.md) (Open)
- [Tab Closing](../issues/22-tab-system-tab-closing.md)
- [Tab Titles](../issues/23-tab-system-tab-titles.md)
- [Favicons](../issues/24-tab-system-favicons.md)
- [Loading Indicators](../issues/25-tab-system-loading-indicators.md)
- [Keyboard Shortcuts](../issues/26-tab-system-keyboard-shortcuts.md)

### Phase 3 — Browser Data _(Milestone 4)_

- [History](../issues/27-browser-data-history.md)
- [Bookmarks](../issues/28-browser-data-bookmarks.md)
- [Downloads](../issues/29-browser-data-downloads.md)
- [Sessions](../issues/30-browser-data-sessions.md)
- [Preferences](../issues/31-browser-data-preferences.md)

### Phase 4 — Modern UX & Customization _(Milestone 5)_

- [New Tab Page](../issues/32-ux-new-tab-page.md)
- [Settings](../issues/33-ux-settings.md)
- [Themes](../issues/34-ux-themes.md)
- [Context Menus](../issues/35-ux-context-menus.md)
- [Customization](../issues/36-ux-customization.md)

### Phase 5 — Privacy & Security _(Milestone 6)_

- [Private Browsing](../issues/37-privacy-security-private-browsing.md)
- [Permissions](../issues/38-privacy-security-permissions.md)
- [Cookies](../issues/39-privacy-security-cookies.md)
- [Storage Controls](../issues/40-privacy-security-storage-controls.md)
- [Security Indicators](../issues/41-privacy-security-security-indicators.md)
- [Privacy Controls](../issues/42-privacy-security-privacy-controls.md)

### Phase 6 — Advanced Browser _(Milestone 7)_

- [Workspaces](../issues/43-advanced-browser-workspaces.md)
- [Tab Groups](../issues/44-advanced-browser-tab-groups.md)
- [Split View](../issues/45-advanced-browser-split-view.md)
- [Reading Mode](../issues/46-advanced-browser-reading-mode.md)
- [Session Manager](../issues/47-advanced-browser-session-manager.md)

### Phase 7 — AI _(Milestone 8)_

- [AI Sidebar](../issues/48-ai-sidebar.md)
- [Page Summarization](../issues/49-ai-page-summarization.md)
- [Page Q&A](../issues/50-ai-page-q-a.md)
- [Smart Search](../issues/51-ai-smart-search.md)
- [Local LLM Support](../issues/52-ai-local-llm-support.md)

### Phase 8 — Testing & Optimization _(Milestone 9)_

- [Unit Tests](../issues/53-testing-optimization-unit-tests.md)
- [Integration Tests](../issues/54-testing-optimization-integration-tests.md)
- [End-to-End Tests](../issues/55-testing-optimization-end-to-end-tests.md)
- [Security Testing](../issues/56-testing-optimization-security-testing.md)
- [Performance Optimization](../issues/57-testing-optimization-performance-optimization.md)

### Phase 9 — Release _(Milestone 10)_

- [Windows Distribution](../issues/58-release-windows.md)
- [Linux Distribution](../issues/59-release-linux.md)
- [macOS Distribution](../issues/60-release-macos.md)
- [Installers](../issues/61-release-installers.md)
- [Auto Updates](../issues/62-release-auto-updates.md)
- [Release Pipeline](../issues/63-release-pipeline.md)

### Phase 10 — Best-of-Every-Browser Core _(Milestone 11)_

- [Universal Command Palette (Ctrl+K)](../issues/64-command-palette-quick-launcher.md)
- [Vertical Tabs & Collapsible Sidebar](../issues/65-vertical-tabs-collapsible-sidebar.md)
- [Tab Hibernation & Memory Saver](../issues/66-tab-hibernation-memory-saver.md)
- [Native Ad, Tracker & Fingerprint Blocker](../issues/67-native-ad-tracker-fingerprint-blocker.md)
- [Glance / Peek Link Previews](../issues/68-glance-peek-link-previews.md)
- [Unified Media Hub & Floating PiP](../issues/69-picture-in-picture-media-hub.md)
- [Pinned Web Panels & Companion Side Apps](../issues/70-web-panels-pinned-side-apps.md)
- [Smart Collections & Visual Web Clipper](../issues/71-collections-visual-clipper.md)
- [Chrome MV3 Extension Compatibility](../issues/72-chrome-mv3-extension-runtime.md)
- [PWA & Site-as-App Window Mode](../issues/73-pwa-app-mode-installer.md)
- [Full-Page Screenshot & Annotation Studio](../issues/74-builtin-screenshot-annotation-studio.md)
- [Local-First Credential & Passkey Vault](../issues/75-password-passkey-vault-integration.md)
- [Opt-In Mouse Gestures & Radial Menu](../issues/76-mouse-gestures-radial-menu.md)
- [Quick Dev Overlay & Network/JSON/JWT Inspector](../issues/77-devtools-network-har-inspector.md)
- [Opt-In E2EE Sync (BYO Storage / P2P)](../issues/78-cross-device-e2ee-sync-protocol.md)
- [WCAG 2.2 AA Accessibility & Keyboard Nav](../issues/79-accessibility-screen-reader-high-contrast.md)

### Phase 11 — Market-First Innovations _(Milestone 12)_

- [Live Semantic Memory Graph & Time-Travel Recall](../issues/80-semantic-memory-graph-time-travel.md)
- [Visual Research Trails (Breadcrumb Tree)](../issues/81-research-trails-visual-breadcrumb-tree.md)
- [Tab-Decay Auto-Archiver & Daily Digest](../issues/82-tab-decay-smart-digest-archiver.md)
- [Zero-Account Multiplayer WebRTC Co-Browsing](../issues/83-multiplayer-webrtc-co-browsing-rooms.md)
- [Programmable Page Automations & Smart Flows](../issues/84-programmable-page-automations-flows.md)
- [Page Lens: Persistent Live DOM/CSS Remix](../issues/85-page-lens-live-dom-css-remix.md)
- [Multi-Tab AI Synthesis & Comparison Matrix](../issues/86-multi-tab-ai-synthesis-compare.md)
- [One-Click Zero-Trust Burner Tabs](../issues/87-zero-trust-burner-tabs.md)
- [Adaptive Focus Mode & Dopamine Shield](../issues/88-adaptive-focus-dopamine-shield.md)
- [Background Page-Change Watcher & Diff Alerts](../issues/89-live-page-diff-change-watcher.md)
- [Universal Dropzone Shelf](../issues/90-universal-clipboard-dropzone-shelf.md)
- [1-Click Offline Single-File Snapshot Archive](../issues/91-offline-first-snapshot-archive.md)
- [Local Context-Aware Form Copilot](../issues/92-ai-form-copilot-structured-autofill.md)
- [Nous CLI & Local IDE/Terminal Bridge](../issues/93-workspace-command-scripts-cli-bridge.md)
- [Local-First Voice Navigation & Dictation](../issues/94-voice-whisper-local-command-mode.md)
- [Real-Time Privacy & Telemetry-Zero Audit HUD](../issues/95-telemetry-zero-proof-privacy-audit-panel.md)

<!-- # Nous Roadmap

## Phase 0 — Foundation

- Repository setup
- Architecture
- Development environment
- Git workflow
- CI
- Documentation

## Phase 1 — Browser Shell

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

## Phase 2 — Tab System

- Multiple tabs
- Tab switching
- Tab closing
- Tab titles
- Favicons
- Loading indicators
- Keyboard shortcuts

## Phase 3 — Browser Data

- History
- Bookmarks
- Downloads
- Sessions
- Preferences

## Phase 4 — UX

- New tab page
- Settings
- Themes
- Context menus
- Customization

## Phase 5 — Privacy & Security

- Private browsing
- Permissions
- Cookies
- Storage controls
- Security indicators
- Privacy controls

## Phase 6 — Advanced Browser

- Workspaces
- Tab groups
- Split view
- Reading mode
- Session manager

## Phase 7 — AI

- AI sidebar
- Page summarization
- Page Q&A
- Smart search
- Local LLM support

## Phase 8 — Testing & Optimization

- Unit tests
- Integration tests
- End-to-end tests
- Security testing
- Performance optimization

## Phase 9 — Release

- Windows
- Linux
- macOS
- Installers
- Auto updates
- Release pipeline -->
