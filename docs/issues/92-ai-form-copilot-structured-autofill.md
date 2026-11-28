# Issue #92: Phase 11 : Innovation - Local Context-Aware Form Copilot

- **State**: PLANNED / ROADMAP
- **Milestone**: Phase 11: Market-First Innovations
- **Labels**: `enhancement, ai, security, phase-11`

---

## Overview

Fill repetitive developer, hackathon, or job-application forms using local encrypted profile cards (Bio, Links, Stack, Addresses) with an explicit per-field diff preview before inserting.

---

## Scope & Boundaries

### In Scope

- Encrypted local Profile Cards (Dev Profile, Work, Personal).
- Smart field-matching via DOM labels/aria/placeholders + optional local LLM.
- Floating preview popover showing exact values before filling.
- Zero auto-submit; zero external data transmission unless user-configured.

---

## Acceptance Criteria (Definition of Done)

- [ ] Accurately maps profile fields to multi-input web forms.
- [ ] Never fills sensitive fields without explicit user click.
- [ ] Profile data is encrypted at rest.
