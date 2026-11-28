# Issue #75: Phase 10 : Core - Local-First Credential & Passkey Vault

- **State**: PLANNED / ROADMAP
- **Milestone**: Phase 10: Best-of-Every-Browser Core
- **Labels**: `enhancement, main-process, security, phase-10`

---

## Overview

Provide an encrypted local-first password & WebAuthn passkey vault (OS Keychain / Argon2id-backed) with optional bridge support for KeePassXC/Bitwarden/1Password — zero forced cloud lock-in.

---

## Scope & Boundaries

### In Scope

- Local encrypted credential store backed by OS safeStorage / Argon2id master key.
- Autofill prompt on login forms with explicit user confirmation.
- Password generator & breach/reuse check (k-anonymity HIBP option).
- Import/export standard CSV/JSON.

---

## Acceptance Criteria (Definition of Done)

- [ ] Credentials are encrypted at rest and never logged in plaintext.
- [ ] Autofill requires explicit user click or shortcut.
- [ ] Import from Chrome/Firefox CSV works cleanly.
