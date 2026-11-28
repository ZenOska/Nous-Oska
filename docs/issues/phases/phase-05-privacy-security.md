# Phase 5: Privacy & Security Hardening (PR-Sized Issues)

Granular PR-sized implementation issues breaking down Phase 5 epics (#37–#42).

---

### Issue #146: Implement ephemeral Private Window session partition (persist:private-*)
- **Parent Epic:** #37
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, security, phase-5`
- **Target Files:** `src/main/privacy/private-session.ts`
- **Acceptance Criteria:** Zero disk writes for history, cache, cookies, or localStorage.

### Issue #147: Build Private Browsing window chrome & visual indicator
- **Parent Epic:** #37
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ui, phase-5`
- **Target Files:** `src/renderer/chrome/private-badge.tsx`
- **Acceptance Criteria:** Distinct dark-violet chrome indicator and Ctrl+Shift+N shortcut.

### Issue #148: Intercept session.setPermissionRequestHandler with interactive prompt UI
- **Parent Epic:** #38
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, renderer, phase-5`
- **Target Files:** `src/main/privacy/permissions.ts`
- **Acceptance Criteria:** Prompt for Camera, Mic, Geolocation, Notifications, Clipboard, MIDI.

### Issue #149: Build Per-Site Permissions Manager in Settings & Site Info popover
- **Parent Epic:** #38
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, storage, phase-5`
- **Target Files:** `src/renderer/pages/settings-permissions.tsx`
- **Acceptance Criteria:** Allow/Block/Ask per origin with one-click reset.

### Issue #150: Build Cookie Inspector & Per-Site Cookie policy (Block 3P, Clear on Exit)
- **Parent Epic:** #39
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, renderer, phase-5`
- **Target Files:** `src/main/privacy/cookies.ts`
- **Acceptance Criteria:** View, filter, and delete cookies per domain; auto-block third-party cookies.

### Issue #151: Implement URL Tracking Parameter Stripper (utm_*, gclid, fbclid, igshid)
- **Parent Epic:** #39
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, privacy, phase-5`
- **Target Files:** `src/main/privacy/url-cleaner.ts`
- **Acceptance Criteria:** Strip known tracking query params on navigation and link copy.

### Issue #152: Build Site Storage & Quota Explorer (IndexedDB, Cache, ServiceWorkers, LocalStorage)
- **Parent Epic:** #40
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, renderer, phase-5`
- **Target Files:** `src/main/privacy/storage-inspector.ts`
- **Acceptance Criteria:** Inspect storage footprint per origin and clear selectively.

### Issue #153: Implement 'Clear Browsing Data' dialog with granular time range & data types
- **Parent Epic:** #40
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, main-process, phase-5`
- **Target Files:** `src/renderer/modals/clear-data.tsx`
- **Acceptance Criteria:** Wipe history, cache, cookies, or site data cleanly.

### Issue #154: Extract TLS certificate chain & cipher suite via Electron certificate-error/verify
- **Parent Epic:** #41
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, security, phase-5`
- **Target Files:** `src/main/security/tls-inspector.ts`
- **Acceptance Criteria:** Expose cert issuer, validity, SANs, and protocol version to renderer.

### Issue #155: Build interactive Site Security & Certificate Popover on lock icon click
- **Parent Epic:** #41
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ui, phase-5`
- **Target Files:** `src/renderer/address-bar/security-popover.tsx`
- **Acceptance Criteria:** Show HTTPS status, cert details, active permissions, and blocked trackers.

### Issue #156: Implement HTTPS-Only / HTTPS-First upgrade mode with warning interstitial
- **Parent Epic:** #41
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, security, phase-5`
- **Target Files:** `src/main/security/https-upgrade.ts`
- **Acceptance Criteria:** Automatically upgrade HTTP requests to HTTPS with user bypass option.

### Issue #157: Implement strict Electron CSP, sandbox=true & webview/navigation guardrails
- **Parent Epic:** #42
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, security, phase-5`
- **Target Files:** `src/main/security/hardening.ts`
- **Acceptance Criteria:** Enforce contextIsolation, disable nodeIntegration, block unsafe file:// nav.

### Issue #158: Add DNS-over-HTTPS (DoH) resolver configuration in Privacy Settings
- **Parent Epic:** #42
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, privacy, phase-5`
- **Target Files:** `src/main/privacy/doh.ts`
- **Acceptance Criteria:** Configure app.configureHostResolver for Cloudflare, Quad9, NextDNS, or Custom.

### Issue #159: Add WebRTC IP leak protection policy (disable_non_proxied_udp)
- **Parent Epic:** #42
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, privacy, phase-5`
- **Target Files:** `src/main/privacy/webrtc-policy.ts`
- **Acceptance Criteria:** Prevent local IP exposure via WebRTC when enabled.

### Issue #160: Add Safe Browsing / Phishing & Malicious URL local bloom-filter check
- **Parent Epic:** #42
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, security, phase-5`
- **Target Files:** `src/main/security/phishing-check.ts`
- **Acceptance Criteria:** Privacy-preserving local hash-prefix check before loading known phishing URLs.

### Issue #161: Implement Global Privacy Control (GPC) & Do Not Track header injection
- **Parent Epic:** #38
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, privacy, phase-5`
- **Target Files:** `src/main/privacy/headers.ts`
- **Acceptance Criteria:** Send Sec-GPC: 1 header when enabled.

### Issue #162: Add 'Forget This Site' one-click complete origin purge
- **Parent Epic:** #37
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, privacy, phase-5`
- **Target Files:** `src/main/privacy/forget-site.ts`
- **Acceptance Criteria:** Delete all history, cookies, cache, storage, and permissions for a domain.

### Issue #163: Write Phase 5 security & privacy regression test suite
- **Parent Epic:** #42
- **State:** PLANNED / ROADMAP
- **Labels:** `testing, security, phase-5`
- **Target Files:** `tests/privacy/`
- **Acceptance Criteria:** Verify private partition isolation, tracking stripping, and CSP boundaries.

