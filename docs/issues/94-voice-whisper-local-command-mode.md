# Issue #94: Phase 11 : Innovation - Local-First Voice Navigation & Dictation

- **State**: PLANNED / ROADMAP
- **Milestone**: Phase 11: Market-First Innovations
- **Labels**: `enhancement, ai, accessibility, phase-11`

---

## Overview

Add push-to-talk local voice commands and dictation (on-device Whisper/WebSpeech) to open tabs, search memory, or summarize pages hands-free with zero audio sent to the cloud.

---

## Scope & Boundaries

### In Scope

- Push-to-talk hotkey (Alt+Space / customizable) with waveform HUD.
- Intent router mapping speech to Command Palette & AI Sidebar actions.
- On-device transcription option (whisper.cpp / ONNX) with mic indicator.
- Zero background listening when inactive.

---

## Acceptance Criteria (Definition of Done)

- [ ] Voice commands execute navigation and AI queries hands-free.
- [ ] Microphone stream closes immediately when push-to-talk is released.
- [ ] Works offline with local model.
