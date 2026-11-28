# Phase 11: Market-First Innovations (PR-Sized Issues)

Granular PR-sized implementation issues breaking down Phase 11 epics (#80–#95) — features the browser market has yet to see, built to make Nous uniquely indispensable.

---

### Set up local SQLite-vec / HNSW vector index & semantic memory schema
- **Parent Epic:** #80
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, ai, storage, phase-11`
- **Target Files:** `src/main/memory/vector-db.ts`
- **Acceptance Criteria:** Store page chunks, headings, scroll offsets, and embeddings locally.

### Build background page-text chunker & local embedding pipeline (Ollama/ONNX)
- **Parent Epic:** #80
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, ai, phase-11`
- **Target Files:** `src/main/memory/indexer.ts`
- **Acceptance Criteria:** Index read pages asynchronously with low CPU budget.

### Implement Privacy Exclusion Engine for Memory Graph (banking, auth, private, pause)
- **Parent Epic:** #80
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, privacy, phase-11`
- **Target Files:** `src/main/memory/exclusions.ts`
- **Acceptance Criteria:** Never index sensitive or private-mode pages.

### Build Time-Travel Recall UI & scroll-offset deep-jump restoration
- **Parent Epic:** #80
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ai, phase-11`
- **Target Files:** `src/renderer/memory/recall.tsx`
- **Acceptance Criteria:** Search by concept and jump straight to the exact remembered paragraph.

### Track parent-child tab/link navigation provenance graph in real time
- **Parent Epic:** #81
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, phase-11`
- **Target Files:** `src/main/trails/tracker.ts`
- **Acceptance Criteria:** Record how every tab was spawned from search or parent link.

### Build interactive Visual Research Trails tree drawer & Mermaid/MD export
- **Parent Epic:** #81
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ui, phase-11`
- **Target Files:** `src/renderer/trails/tree-view.tsx`
- **Acceptance Criteria:** Explore, prune, and replay research sessions visually.

### Implement Tab-Decay scheduler identifying stale unpinned tabs (>24h/48h/7d)
- **Parent Epic:** #82
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, phase-11`
- **Target Files:** `src/main/decay/scheduler.ts`
- **Acceptance Criteria:** Respect pinned, workspace-locked, and active media tabs.

### Generate 2-line AI/extractive summary before archiving stale tabs
- **Parent Epic:** #82
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, ai, phase-11`
- **Target Files:** `src/main/decay/summarizer.ts`
- **Acceptance Criteria:** Never lose context when cleaning up tab clutter.

### Build searchable Archived Tab Digest feed with 1-click Restore
- **Parent Epic:** #82
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ui, phase-11`
- **Target Files:** `src/renderer/decay/digest.tsx`
- **Acceptance Criteria:** Clean tab strip + zero anxiety about closing tabs.

### Implement zero-account WebRTC signaling & peer-to-peer room manager
- **Parent Epic:** #83
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, network, phase-11`
- **Target Files:** `src/main/cobrowse/webrtc.ts`
- **Acceptance Criteria:** Create/join ephemeral co-browsing rooms via invite code.

### Sync active URL, scroll position (Follow Mode) & live multi-user cursors
- **Parent Epic:** #83
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, network, phase-11`
- **Target Files:** `src/renderer/cobrowse/sync.ts`
- **Acceptance Criteria:** Real-time pair-debugging and study sessions.

### Build ephemeral canvas ink annotation overlay & host permission controls
- **Parent Epic:** #83
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ui, phase-11`
- **Target Files:** `src/renderer/cobrowse/annotations.tsx`
- **Acceptance Criteria:** Draw/highlight on shared page; host can revoke control anytime.

### Build DOM Action Recorder (click, input, extract CSS/XPath, wait)
- **Parent Epic:** #84
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, main-process, phase-11`
- **Target Files:** `src/main/flows/recorder.ts`
- **Acceptance Criteria:** Record repeatable multi-step web workflows visually.

### Implement sandboxed Flow Runner with step preview & mutation confirmation
- **Parent Epic:** #84
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, security, phase-11`
- **Target Files:** `src/main/flows/runner.ts`
- **Acceptance Criteria:** Always pause for user confirmation before form submits.

### Add AI natural-language Flow Generator & 1-click Sidebar Macro pins
- **Parent Epic:** #84
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ai, phase-11`
- **Target Files:** `src/renderer/flows/studio.tsx`
- **Acceptance Criteria:** Extract tables/data across tabs into CSV, JSON, or Markdown.

### Build Visual 'Zap / Hide Element' picker & per-domain CSS rule editor
- **Parent Epic:** #85
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ui, phase-11`
- **Target Files:** `src/renderer/lens/picker.tsx`
- **Acceptance Criteria:** Click any annoying banner/sidebar to permanently hide it on that domain.

### Implement persistent per-domain Page Lens injector & 1-click Reset
- **Parent Epic:** #85
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, renderer, phase-11`
- **Target Files:** `src/main/lens/injector.ts`
- **Acceptance Criteria:** Apply custom CSS/dark-mode fixes automatically on revisit.

### Add AI 'Restyle This Page' prompt & shareable Lens JSON preset import/export
- **Parent Epic:** #85
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ai, phase-11`
- **Target Files:** `src/renderer/lens/ai-restyle.ts`
- **Acceptance Criteria:** Generate clean dark/high-contrast skins on demand.

### Build Multi-Tab selector (@tabs / @group) in AI Sidebar
- **Parent Epic:** #86
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ai, phase-11`
- **Target Files:** `src/renderer/ai/multi-tab-picker.tsx`
- **Acceptance Criteria:** Select 2–10 open tabs as unified AI context.

### Implement Multi-Tab Synthesis prompt & structured Comparison Matrix renderer
- **Parent Epic:** #86
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, renderer, phase-11`
- **Target Files:** `src/renderer/ai/comparison-matrix.tsx`
- **Acceptance Criteria:** Side-by-side specs, pros/cons, and contradiction detection with citations.

### Implement ephemeral Burner Tab session partition (persist:false) & fingerprint wipe
- **Parent Epic:** #87
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, security, phase-11`
- **Target Files:** `src/main/privacy/burner.ts`
- **Acceptance Criteria:** 1-click isolated disposable tab via Ctrl+Shift+B.

### Add Burner Tab flame UI indicator & verified memory/cache wipe on close
- **Parent Epic:** #87
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, security, phase-11`
- **Target Files:** `src/renderer/tabs/burner-badge.tsx`
- **Acceptance Criteria:** Zero disk or history trace after closing.

### Build Focus Session timer & distraction-site block/grayscale policy
- **Parent Epic:** #88
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, main-process, phase-11`
- **Target Files:** `src/renderer/focus/timer.tsx`
- **Acceptance Criteria:** Toolbar Pomodoro/Flow timer with custom distraction lists.

### Implement Feed/Shorts/Reels CSS dampener & 5-second Intentional Visit gate
- **Parent Epic:** #88
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, renderer, phase-11`
- **Target Files:** `src/main/focus/dampener.ts`
- **Acceptance Criteria:** Healthy friction against mindless scrolling.

### Build background Page-Change Watcher scheduler & CSS-selector text extractor
- **Parent Epic:** #89
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, phase-11`
- **Target Files:** `src/main/watcher/scheduler.ts`
- **Acceptance Criteria:** Monitor docs/releases/pricing locally on schedule.

### Implement normalized text/DOM diff engine & Before/After diff viewer
- **Parent Epic:** #89
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ui, phase-11`
- **Target Files:** `src/renderer/watcher/diff-view.tsx`
- **Acceptance Criteria:** Highlight exact changes without noisy timestamp diffs.

### Build floating edge-triggered Universal Dropzone Shelf UI
- **Parent Epic:** #90
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ui, phase-11`
- **Target Files:** `src/renderer/dropzone/shelf.tsx`
- **Acceptance Criteria:** Drag links, images, snippets, and files across tabs seamlessly.

### Implement OS drag-out & 1-click Copy All / Save to Collection from Dropzone
- **Parent Epic:** #90
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, renderer, phase-11`
- **Target Files:** `src/main/dropzone/export.ts`
- **Acceptance Criteria:** Drag staged items straight into IDE, docs, or email.

### Build single-file Offline Snapshot bundler (inline CSS/images/HTML)
- **Parent Epic:** #91
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, storage, phase-11`
- **Target Files:** `src/main/archive/bundler.ts`
- **Acceptance Criteria:** 1-click faithful offline page capture.

### Build Offline Snapshot Library & automatic 404/offline fallback prompt
- **Parent Epic:** #91
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, storage, phase-11`
- **Target Files:** `src/renderer/pages/offline-library.tsx`
- **Acceptance Criteria:** Search and replay archived pages with zero internet.

### Create encrypted local Profile Cards store (Dev, Work, Personal)
- **Parent Epic:** #92
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, security, phase-11`
- **Target Files:** `src/main/copilot/profiles.ts`
- **Acceptance Criteria:** Store bio, GitHub/portfolio URLs, stack, and addresses securely.

### Build Form Copilot field-mapper & explicit per-field preview popover
- **Parent Epic:** #92
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ai, phase-11`
- **Target Files:** `src/renderer/copilot/preview.tsx`
- **Acceptance Criteria:** Never auto-submits; user approves every filled field.

### Implement token-authenticated local IPC socket/named-pipe server (opt-in)
- **Parent Epic:** #93
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, developer-experience, phase-11`
- **Target Files:** `src/main/cli-bridge/server.ts`
- **Acceptance Criteria:** Expose safe local control to terminal/IDE tools.

### Build 
ous CLI binary (nous open, nous tabs, nous read, nous clip)
- **Parent Epic:** #93
- **State:** PLANNED / ROADMAP
- **Labels:** `developer-experience, phase-11`
- **Target Files:** `packages/cli/`
- **Acceptance Criteria:** Pipe active page Markdown straight into terminal or AI agents.

### Implement push-to-talk hotkey & live waveform HUD for Voice Commands
- **Parent Epic:** #94
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, accessibility, phase-11`
- **Target Files:** `src/renderer/voice/hud.tsx`
- **Acceptance Criteria:** Zero background listening when key is released.

### Integrate local Whisper.cpp / ONNX transcription & Command Palette intent router
- **Parent Epic:** #94
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, ai, phase-11`
- **Target Files:** `src/main/voice/transcriber.ts`
- **Acceptance Criteria:** 100% offline voice navigation and dictation.

### Build Real-Time Privacy & Telemetry-Zero Audit HUD (per-tab requests & RAM)
- **Parent Epic:** #95
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, privacy, phase-11`
- **Target Files:** `src/renderer/audit/hud.tsx`
- **Acceptance Criteria:** Live breakdown of blocked vs. allowed domains and memory.

### Implement browser-wide Outbound Connection Audit Log proving zero telemetry
- **Parent Epic:** #95
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, privacy, phase-11`
- **Target Files:** `src/main/audit/outbound-log.ts`
- **Acceptance Criteria:** Verifiable proof that Nous makes zero hidden phone-home calls.

### Add Semantic Memory Graph interactive 2D topic/cluster map view
- **Parent Epic:** #80
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ai, phase-11`
- **Target Files:** `src/renderer/memory/graph-view.tsx`
- **Acceptance Criteria:** Explore connected reading history visually by topic.

### Add 'Resume Research Trail' workspace restore from any saved trail
- **Parent Epic:** #81
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, renderer, phase-11`
- **Target Files:** `src/main/trails/restore.ts`
- **Acceptance Criteria:** Reopen an entire research branch in one click.

### Add end-to-end encrypted WebRTC DataChannel verification code (SAS) in Co-Browsing
- **Parent Epic:** #83
- **State:** PLANNED / ROADMAP
- **Labels:** `security, network, phase-11`
- **Target Files:** `src/main/cobrowse/sas.ts`
- **Acceptance Criteria:** Verify peer identity with short emoji/word SAS.

### Add scheduled Flow execution & desktop notification on threshold/change
- **Parent Epic:** #84
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, phase-11`
- **Target Files:** `src/main/flows/scheduler.ts`
- **Acceptance Criteria:** Run user-approved read-only flows on a local schedule.

### Add 'Export Synthesis to Collection / Markdown / Clipboard' in Multi-Tab AI
- **Parent Epic:** #86
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ai, phase-11`
- **Target Files:** `src/renderer/ai/export-synthesis.ts`
- **Acceptance Criteria:** Save AI comparison matrices directly into research boards.

### Build local-only Focus Analytics & Streak summary card on New Tab Page
- **Parent Epic:** #88
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ux, phase-11`
- **Target Files:** `src/renderer/focus/stats.tsx`
- **Acceptance Criteria:** Motivating, private focus streaks.

### Add full-text FTS5 indexing across all saved Offline Snapshots
- **Parent Epic:** #91
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, storage, phase-11`
- **Target Files:** `src/main/archive/fts.ts`
- **Acceptance Criteria:** Instant offline search across saved articles.

### Write Phase 11 unit & integration tests for Memory Graph, Burner Tabs & Flows
- **Parent Epic:** #80
- **State:** PLANNED / ROADMAP
- **Labels:** `testing, phase-11`
- **Target Files:** `tests/innovations/`
- **Acceptance Criteria:** Verify privacy exclusions, burner wipe, and flow safety gates.


