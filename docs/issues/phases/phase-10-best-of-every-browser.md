# Phase 10: Best-of-Every-Browser Core (PR-Sized Issues)

Granular PR-sized implementation issues breaking down Phase 10 epics (#64–#79) — keeping every browser's best strengths while removing their bloat, telemetry, and lock-in.

---

### Build Command Palette modal shell & Ctrl+K / Cmd+K global trigger
- **Parent Epic:** #64
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ux, phase-10`
- **Target Files:** `src/renderer/command-palette/modal.tsx`
- **Acceptance Criteria:** Instant zero-lag overlay with keyboard focus trap.

### Implement fuzzy scorer ranking Open Tabs, Bookmarks, History & Actions
- **Parent Epic:** #64
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, main-process, phase-10`
- **Target Files:** `src/renderer/command-palette/scorer.ts`
- **Acceptance Criteria:** Sub-16ms ranking across thousands of items.

### Add inline Command Palette utilities (math eval, unit convert, slash commands)
- **Parent Epic:** #64
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, phase-10`
- **Target Files:** `src/renderer/command-palette/actions.ts`
- **Acceptance Criteria:** Execute /split, /burner, /sleep, /ai, /theme directly.

### Build Vertical Tab Rail component with pinned icon grid & tab list
- **Parent Epic:** #65
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ui, phase-10`
- **Target Files:** `src/renderer/tabs/vertical-rail.tsx`
- **Acceptance Criteria:** Arc/Zen-style vertical tabs with smooth animations.

### Implement Collapsible Auto-Hide Sidebar with edge-hover & Ctrl+B toggle
- **Parent Epic:** #65
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, main-process, phase-10`
- **Target Files:** `src/renderer/chrome/sidebar-collapse.ts`
- **Acceptance Criteria:** Full-bleed viewport when collapsed; instant hover reveal.

### Add instant Horizontal <-> Vertical Tab layout switcher in toolbar/settings
- **Parent Epic:** #65
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ux, phase-10`
- **Target Files:** `src/renderer/tabs/layout-switch.ts`
- **Acceptance Criteria:** Zero hidden-UI confusion; switch layouts anytime.

### Implement tab inactivity tracker & configurable sleep policy engine
- **Parent Epic:** #66
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, performance, phase-10`
- **Target Files:** `src/main/tabs/hibernation-policy.ts`
- **Acceptance Criteria:** Exclude pinned, audio, WebRTC, and dirty-form tabs.

### Implement WebContentsView state snapshot & discard/wake lifecycle
- **Parent Epic:** #66
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, performance, phase-10`
- **Target Files:** `src/main/tabs/hibernation-runner.ts`
- **Acceptance Criteria:** Save scroll/URL/title, destroy view, restore seamlessly on click.

### Add Sleeping Tab visual badge & RAM-saved counter in tab tooltip
- **Parent Epic:** #66
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ui, phase-10`
- **Target Files:** `src/renderer/tabs/sleep-badge.tsx`
- **Acceptance Criteria:** Show dimmed icon and memory reclaimed.

### Integrate Rust/WASM or native EasyList/EasyPrivacy filter engine (@ghostery/adblocker)
- **Parent Epic:** #67
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, privacy, phase-10`
- **Target Files:** `src/main/shields/filter-engine.ts`
- **Acceptance Criteria:** Pre-dispatch blocking in session.webRequest with <1ms overhead.

### Implement CNAME-cloaking & bounce-tracker mitigation in Shields
- **Parent Epic:** #67
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, privacy, phase-10`
- **Target Files:** `src/main/shields/cname-guard.ts`
- **Acceptance Criteria:** Block disguised first-party trackers.

### Build Cosmetic Ad-Element Hiding CSS injector & custom element picker
- **Parent Epic:** #67
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, renderer, phase-10`
- **Target Files:** `src/main/shields/cosmetic.ts`
- **Acceptance Criteria:** Collapse empty ad slots cleanly.

### Implement Canvas, WebGL, AudioContext & Screen fingerprint noise/mitigation
- **Parent Epic:** #67
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, privacy, phase-10`
- **Target Files:** `src/main/shields/fingerprint.ts`
- **Acceptance Criteria:** Farbling/randomization per session without breaking sites.

### Build per-site Shields Popover with live blocked count & 1-click toggle
- **Parent Epic:** #67
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ui, phase-10`
- **Target Files:** `src/renderer/shields/popover.tsx`
- **Acceptance Criteria:** Zero crypto/rewards bloat; pure privacy control.

### Intercept Shift+Click / Alt+Click in webContents for Glance/Peek preview
- **Parent Epic:** #68
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, phase-10`
- **Target Files:** `src/main/navigation/peek.ts`
- **Acceptance Criteria:** Open link in floating WebContentsView modal.

### Build Peek Modal chrome (Expand to Tab, Open External, Escape close)
- **Parent Epic:** #68
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ui, phase-10`
- **Target Files:** `src/renderer/peek/modal.tsx`
- **Acceptance Criteria:** Promote live view to real tab with zero reload.

### Build Toolbar Media Hub popover listing all audio/video tabs
- **Parent Epic:** #69
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, main-process, phase-10`
- **Target Files:** `src/renderer/media/hub.tsx`
- **Acceptance Criteria:** Play/pause, skip, and per-tab mute/volume from anywhere.

### Implement Floating Picture-in-Picture window & optional Auto-PiP on tab switch
- **Parent Epic:** #69
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, renderer, phase-10`
- **Target Files:** `src/main/media/pip.ts`
- **Acceptance Criteria:** Always-on-top video window with playback controls.

### Build Web Panels side-rail & persistent WebContentsView drawer
- **Parent Epic:** #70
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, main-process, phase-10`
- **Target Files:** `src/renderer/panels/rail.tsx`
- **Acceptance Criteria:** Pin Docs, Chat, Music, or Notes in a slim side drawer.

### Add per-panel Mobile/Desktop User-Agent toggle & unread badge observer
- **Parent Epic:** #70
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, phase-10`
- **Target Files:** `src/main/panels/ua-toggle.ts`
- **Acceptance Criteria:** Render mobile-friendly companion apps in narrow panels.

### Design Collections SQLite schema (boards, clipped cards, quotes, images, tags)
- **Parent Epic:** #71
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, storage, phase-10`
- **Target Files:** `src/main/collections/store.ts`
- **Acceptance Criteria:** Store rich web clippings locally.

### Build Collections visual board drawer & right-click 'Clip to Collection'
- **Parent Epic:** #71
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ui, phase-10`
- **Target Files:** `src/renderer/collections/board.tsx`
- **Acceptance Criteria:** Drag links/text/images into visual boards.

### Implement Collection Exporter (Markdown, Obsidian/Notion-ready MD, JSON, CSV)
- **Parent Epic:** #71
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, phase-10`
- **Target Files:** `src/main/collections/exporter.ts`
- **Acceptance Criteria:** Portable open-format exports.

### Integrate electron-chrome-extensions / MV3 polyfill runtime in main process
- **Parent Epic:** #72
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, architecture, phase-10`
- **Target Files:** `src/main/extensions/runtime.ts`
- **Acceptance Criteria:** Load unpacked or CRX MV3 extensions.

### Implement MV3 chrome.storage, chrome.tabs & declarativeNetRequest bridge
- **Parent Epic:** #72
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, phase-10`
- **Target Files:** `src/main/extensions/apis.ts`
- **Acceptance Criteria:** Support core APIs for password managers and dev extensions.

### Build Extensions Manager UI (nous://extensions) & toolbar action pins
- **Parent Epic:** #72
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ui, phase-10`
- **Target Files:** `src/renderer/pages/extensions.tsx`
- **Acceptance Criteria:** Install, inspect permissions, pin popup, or disable.

### Detect Web App Manifest & build 'Install Site as App' PWA launcher
- **Parent Epic:** #73
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, os-integration, phase-10`
- **Target Files:** `src/main/pwa/installer.ts`
- **Acceptance Criteria:** Launch standalone minimal-chrome app windows.

### Generate OS desktop/Start Menu/Dock shortcuts for installed PWAs
- **Parent Epic:** #73
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, os-integration, phase-10`
- **Target Files:** `src/main/pwa/shortcuts.ts`
- **Acceptance Criteria:** Native OS app integration.

### Implement Visible, Region & Full-Page stitched screenshot capture engine
- **Parent Epic:** #74
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, renderer, phase-10`
- **Target Files:** `src/main/capture/screenshot.ts`
- **Acceptance Criteria:** High-DPI capture via webContents.capturePage.

### Build inline Annotation Studio (arrows, boxes, text, permanent blur/redact)
- **Parent Epic:** #74
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ui, phase-10`
- **Target Files:** `src/renderer/capture/editor.tsx`
- **Acceptance Criteria:** Copy to clipboard or save PNG/WebP.

### Build Argon2id / OS safeStorage encrypted Credential & Passkey SQLite vault
- **Parent Epic:** #75
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, security, phase-10`
- **Target Files:** `src/main/vault/store.ts`
- **Acceptance Criteria:** Local-first zero-knowledge credential storage.

### Implement Login Form detector, autofill popover & password generator
- **Parent Epic:** #75
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, main-process, phase-10`
- **Target Files:** `src/renderer/vault/autofill.tsx`
- **Acceptance Criteria:** Explicit user-confirmed autofill; never silent.

### Add KeePassXC / Bitwarden / 1Password local bridge & CSV import
- **Parent Epic:** #75
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, security, phase-10`
- **Target Files:** `src/main/vault/bridges.ts`
- **Acceptance Criteria:** Use your existing password manager seamlessly.

### Implement opt-in Right-Drag Mouse Gesture recognizer & trail canvas
- **Parent Epic:** #76
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ux, phase-10`
- **Target Files:** `src/renderer/gestures/recognizer.ts`
- **Acceptance Criteria:** Off by default; customizable gestures for power users.

### Build Quick Dev Overlay (JSON tree prettifier, JWT decoder, Copy as cURL/HAR)
- **Parent Epic:** #77
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, developer-experience, phase-10`
- **Target Files:** `src/renderer/devtools/overlay.tsx`
- **Acceptance Criteria:** 1-click API/payload inspection without opening full DevTools.

### Implement client-side XChaCha20-Poly1305 E2EE sync envelope & recovery phrase
- **Parent Epic:** #78
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, security, phase-10`
- **Target Files:** `src/main/sync/crypto.ts`
- **Acceptance Criteria:** Zero-knowledge encryption before any byte leaves device.

### Build Sync Adapters for Local/Cloud Folder, WebDAV & Git Repo
- **Parent Epic:** #78
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, storage, phase-10`
- **Target Files:** `src/main/sync/adapters/`
- **Acceptance Criteria:** Sync bookmarks, collections, and settings with zero vendor lock-in.

### Implement CRDT / timestamp conflict resolution & Sync Status UI
- **Parent Epic:** #78
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, renderer, phase-10`
- **Target Files:** `src/main/sync/merge.ts`
- **Acceptance Criteria:** Never silently lose bookmarks across devices.

### Audit & implement full WCAG 2.2 AA ARIA roles, F6 landmark nav & focus rings
- **Parent Epic:** #79
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, accessibility, phase-10`
- **Target Files:** `src/renderer/`
- **Acceptance Criteria:** 100% keyboard-operable browser chrome.

### Add axe-core accessibility CI gate & high-contrast / reduced-motion modes
- **Parent Epic:** #79
- **State:** PLANNED / ROADMAP
- **Labels:** `testing, accessibility, phase-10`
- **Target Files:** `tests/a11y/`
- **Acceptance Criteria:** Zero critical accessibility regressions.


