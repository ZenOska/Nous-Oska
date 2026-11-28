# Phase 9: Release & Distribution (PR-Sized Issues)

Granular PR-sized implementation issues breaking down Phase 9 epics (#58–#63).

---

### Issue #213: Configure Windows NSIS installer, portable EXE & custom app icon/assets
- **Parent Epic:** #58
- **State:** PLANNED / ROADMAP
- **Labels:** `release, windows, phase-9`
- **Target Files:** `electron-builder.yml, build/win/`
- **Acceptance Criteria:** Produce signed-ready NSIS and portable builds.

### Issue #214: Integrate Windows Authenticode code signing in release CI
- **Parent Epic:** #58
- **State:** PLANNED / ROADMAP
- **Labels:** `release, security, phase-9`
- **Target Files:** `.github/workflows/release.yml`
- **Acceptance Criteria:** Sign Windows binaries to eliminate SmartScreen warnings.

### Issue #215: Configure Linux AppImage, .deb, .rpm & .desktop/AppStream metadata
- **Parent Epic:** #59
- **State:** PLANNED / ROADMAP
- **Labels:** `release, linux, phase-9`
- **Target Files:** `electron-builder.yml, build/linux/`
- **Acceptance Criteria:** Ensure sandbox/SUID/desktop integration works on Ubuntu/Fedora/Arch.

### Issue #216: Publish Linux Flatpak manifest / Flathub-ready build target
- **Parent Epic:** #59
- **State:** PLANNED / ROADMAP
- **Labels:** `release, linux, phase-9`
- **Target Files:** `build/linux/flatpak/`
- **Acceptance Criteria:** Sandboxed Linux distribution option.

### Issue #217: Configure macOS Universal (arm64 + x64) DMG & entitlements plist
- **Parent Epic:** #60
- **State:** PLANNED / ROADMAP
- **Labels:** `release, macos, phase-9`
- **Target Files:** `build/mac/entitlements.mac.plist`
- **Acceptance Criteria:** Support Apple Silicon and Intel Macs.

### Issue #218: Integrate Apple Developer signing & notarization staple step in CI
- **Parent Epic:** #60
- **State:** PLANNED / ROADMAP
- **Labels:** `release, macos, phase-9`
- **Target Files:** `.github/workflows/release.yml`
- **Acceptance Criteria:** Pass macOS Gatekeeper cleanly.

### Issue #219: Build first-run Onboarding & Browser Migration Wizard (Chrome/Edge/Firefox/Arc)
- **Parent Epic:** #61
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ux, phase-9`
- **Target Files:** `src/renderer/pages/onboarding.tsx`
- **Acceptance Criteria:** Import bookmarks, history, and passwords on first launch.

### Issue #220: Integrate electron-updater with staged rollout & Release Notes modal
- **Parent Epic:** #62
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, release, phase-9`
- **Target Files:** `src/main/updater/service.ts`
- **Acceptance Criteria:** Background delta updates with user-controlled restart.

### Issue #221: Add Release Channels selector (Stable, Beta, Nightly) with signature verification
- **Parent Epic:** #62
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, release, phase-9`
- **Target Files:** `src/main/updater/channels.ts`
- **Acceptance Criteria:** Verify update signatures before applying.

### Issue #222: Build multi-OS GitHub Actions release pipeline (tag -> build -> sign -> publish)
- **Parent Epic:** #63
- **State:** PLANNED / ROADMAP
- **Labels:** `ci, release, phase-9`
- **Target Files:** `.github/workflows/release.yml`
- **Acceptance Criteria:** Automated release artifacts + SHA256SUMS.

### Issue #223: Generate SBOM (CycloneDX) & SLSA provenance attestations for every release
- **Parent Epic:** #63
- **State:** PLANNED / ROADMAP
- **Labels:** `security, release, phase-9`
- **Target Files:** `.github/workflows/release.yml`
- **Acceptance Criteria:** Verifiable supply-chain security for users.

### Issue #224: Add Winget, Homebrew Cask & AUR package auto-bump workflow
- **Parent Epic:** #63
- **State:** PLANNED / ROADMAP
- **Labels:** `release, phase-9`
- **Target Files:** `.github/workflows/pkg-bump.yml`
- **Acceptance Criteria:** Keep package managers synced with GitHub Releases.

