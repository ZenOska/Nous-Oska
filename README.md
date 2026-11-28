# Nous

> A modern, open-source desktop web browser designed around speed, privacy, customization, and extensibility.

[![CI](https://github.com/ZenOska/Nous-Oska/actions/workflows/ci.yml/badge.svg)](https://github.com/ZenOska/Nous-Oska/actions/workflows/ci.yml)
[![License: Apache 2.0](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)

## About

Nous is the browser application around an existing, mature web engine. We are not building a rendering engine. The initial desktop application will use Electron and Chromium, with a React and TypeScript interface.

## Vision

Nous aims to make a fast, private, customizable, and extensible desktop browsing experience. Privacy and security are architectural requirements from the start, especially when handling untrusted websites.

## Features

Nous is currently in **Phase 1 (Browser Shell)** — foundational runtime, window lifecycle, renderer, preload bridge, address bar, URL navigation, and back/forward history are implemented (`#1`, `#3`–`#10`). Phases 2–11 and Cross-Cutting Infrastructure are fully specced across **317 tracked issues** ([9 closed, 308 planned](docs/issues/README.md)).

### Best-of-Every-Browser (Pros Kept, Cons Removed)

| Browser | Strengths Adopted in Nous | Cons Eliminated |
| :--- | :--- | :--- |
| **Arc / Zen** | Vertical tabs, collapsible sidebar, Spaces/Workspaces, Split View, Command Palette (`Ctrl+K`), Glance/Peek previews | No hidden-UI confusion (instant Horizontal ↔ Vertical toggle), no OS lock-in, no Swift/proprietary runtime |
| **Brave / Firefox** | Native network-level ad/tracker/CNAME blocker, Canvas/WebGL/Audio fingerprint mitigation, strict container isolation | Zero crypto/rewards/sponsored-tile bloat; Chromium engine compatibility without sluggish JS |
| **Microsoft Edge** | Automatic Tab Hibernation / Memory Saver, Smart Collections & Visual Clipper, clean Split View | Zero telemetry, zero Bing/Copilot upsell popups, zero forced Microsoft account sign-in |
| **Vivaldi / Opera** | Pinned Web Panels, optional Mouse Gestures, per-site customization | Clean, focused UI without 200-option settings mazes or ad-funded speed dials |
| **Chrome** | Manifest V3 extension compatibility layer, PWA Site-as-App mode, DevTools & WebGPU | Zero Google telemetry/Topics tracking, zero RAM-hogging un-slept background tabs |
| **AI Browsers (Dia / Comet)** | Native AI Sidebar, page summarization, RAG Q&A with citations, multi-tab synthesis | 100% local-first (Ollama / `llama.cpp` / ONNX) or user-owned BYOK keys — never cloud-forced |

### Market-First Innovations ("Yet to See" Features)

- **Live Semantic Memory Graph & Time-Travel Recall (`#80`):** Local-only vector index of pages you've read and highlighted — ask *"find that async Rust diagram from last Tuesday"* and jump straight to the exact scroll offset.
- **Visual Research Trails (`#81`):** Automatically maps how tabs branch from Search → Article → Paper → Repo into an interactive, replayable breadcrumb tree.
- **Tab-Decay Auto-Archiver & Daily Digest (`#82`):** Idle tabs (>48h) auto-summarize into 2-line searchable Digest cards instead of piling up into 80 dead tabs.
- **Zero-Account Multiplayer WebRTC Co-Browsing (`#83`):** Instant P2P shared rooms with synced scroll, live cursors, and ephemeral ink annotations for pair-debugging or study sessions.
- **Programmable Page Automations & Smart Flows (`#84`):** Record or describe multi-tab extraction/form workflows once and pin them as 1-click sidebar macros (with explicit confirmation before any mutation).
- **Page Lens — Persistent Live DOM/CSS Remix (`#85`):** Visual element zapper + AI-assisted dark/focus restyling persisted per domain.
- **Multi-Tab AI Synthesis & Comparison Matrix (`#86`):** Select 2–10 tabs to generate structured comparison tables, pros/cons, and contradiction checks with clickable citations.
- **One-Click Zero-Trust Burner Tabs (`#87`):** Ephemeral `persist:false` container tab (`Ctrl+Shift+B`) with randomized fingerprint and cryptographic memory/cache wipe on close.
- **Adaptive Focus Mode & Dopamine Shield (`#88`):** Built-in Flow timer, feed/Shorts CSS dampener, and 5-second Intentional Visit gate.
- **Background Page-Change Watcher (`#89`):** Monitor docs, releases, or pricing pages locally with Before/After DOM diff highlights.
- **Universal Dropzone Shelf (`#90`):** Edge-triggered staging shelf for dragging links, images, snippets, and files across tabs and into your IDE/OS.
- **1-Click Offline Snapshot Archive (`#91`):** Self-contained single-file page snapshots with full-text search for flights or dead links.
- **Local Form Copilot (`#92`), `nous` CLI & IDE Bridge (`#93`), Local Whisper Voice Commands (`#94`), and Real-Time Telemetry-Zero Audit HUD (`#95`).**

## Honest Pros & Cons

### Pros
- **100% Local-First & Telemetry-Zero:** No phone-home analytics, no forced accounts, and a live Outbound Connection Audit HUD (`#95`) to prove it.
- **Strict Process & Security Isolation:** Electron main process owns privileged work; `preload` exposes Zod-validated IPC only; each tab runs in an isolated `WebContentsView` with `contextIsolation` and `sandbox` enabled.
- **Zero Bloat, Maximum Utility:** Combines the best ergonomics of Arc, Brave, Edge, and Vivaldi without crypto wallets, shopping coupons, or cloud lock-in.
- **BYO Everything:** Bring your own LLM (Ollama, LM Studio, or BYOK API), your own sync storage (WebDAV, Git, or local folder via E2EE), and your own password manager (or use the built-in Argon2id vault).

### Cons & Current Trade-Offs
- **Early-Stage Implementation:** Currently at **Phase 1 (Browser Shell)** — Phases 2–11 (Tab System, Data, Privacy Shields, AI, and Innovations) are specced in `docs/issues/` and under active development.
- **Electron / Chromium Binary Footprint:** Bundling Chromium gives near-100% web compatibility and WebGPU support, at the cost of a larger installer size (~90–120 MB) compared to native WebKit/Gecko wrappers.
- **MV3 Extension Subset:** Chrome extension compatibility (`#72`) targets the core Manifest V3 APIs rather than 100% parity with every proprietary Chrome Web Store API.
- **Local AI Hardware Requirements:** Running local LLMs/embeddings (`#52`, `#80`) smoothly requires adequate RAM/VRAM (mitigated via optional BYOK cloud endpoints and lightweight quantized models).

## Architecture

The planned application separates privileged native work from the web-facing user interface:

```text
Nous
├── Electron main process  Windows, sessions, downloads, security
├── Preload                Small, validated API bridge
└── Renderer               React UI: toolbar, tabs, settings
          │
         IPC
          │
       Chromium ── Internet
```

The main process owns privileged operations. The preload exposes only deliberate, validated capabilities. The renderer contains the React interface. Read [the architecture overview](docs/architecture/overview.md) and [security principles](docs/architecture/security.md).

## Technology

| Area                                 | Choice                |
| ------------------------------------ | --------------------- |
| Desktop framework and browser engine | Electron and Chromium |
| Frontend and language                | React and TypeScript  |
| UI styling and build                 | Tailwind CSS and Vite |
| Package manager and state            | pnpm and Zustand      |
| Unit and end-to-end testing          | Vitest and Playwright |
| Linting and formatting               | ESLint and Prettier   |
| CI                                   | GitHub Actions        |

The Phase 0 TypeScript tooling and CI are configured. The Electron + Vite + React application will be initialized together in Phase 1; this repository is not yet a runnable browser.

## Getting Started

There is no browser application to launch yet. To install the repository tooling, clone the repository and read the [development setup](docs/development/setup.md).

```bash
git clone https://github.com/ZenOska/Nous-Oska.git
cd Nous-Oska
corepack pnpm install
```

## Development

Read [CONTRIBUTING.md](CONTRIBUTING.md) and the [development guide](docs/development/setup.md) for branch naming, commits, reviews, and the planned toolchain.

## Roadmap

See [the Nous roadmap](docs/roadmap/roadmap.md) and [the full 317-issue backlog](docs/issues/README.md) for Phases 0–11 and Cross-Cutting Infrastructure.

## Contributing

Issues and pull requests are welcome. Please follow [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md).

## Security

Please report vulnerabilities privately using GitHub's Security Advisories for this repository when enabled. See [SECURITY.md](SECURITY.md) for the policy and planned Electron security boundaries.

## License

Nous is licensed under the [Apache License 2.0](LICENSE).
