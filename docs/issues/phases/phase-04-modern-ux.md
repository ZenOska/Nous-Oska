# Phase 4: Modern UX & Customization (PR-Sized Issues)

Granular PR-sized implementation issues breaking down Phase 4 epics (#32–#36).

---

### Build modular New Tab Page (nous://newtab) with Speed Dial & Quick Search
- **Parent Epic:** #32
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ui, phase-4`
- **Target Files:** `src/renderer/pages/new-tab.tsx`
- **Acceptance Criteria:** Clean, fast NTP with pinned Speed Dial tiles and focused search box.

### Add customizable NTP widgets (Clock, Weather-off-by-default, Recent Tabs, Notes)
- **Parent Epic:** #32
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ui, phase-4`
- **Target Files:** `src/renderer/pages/new-tab-widgets/`
- **Acceptance Criteria:** Toggleable minimal widgets with zero ad/news-feed clutter.

### Support custom NTP backgrounds (Solid, Gradient, Local Image, Unsplash-opt-in)
- **Parent Epic:** #32
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, storage, phase-4`
- **Target Files:** `src/renderer/pages/new-tab-bg.ts`
- **Acceptance Criteria:** Zero-latency local wallpaper persistence.

### Build structured Settings UI (nous://settings) with left-rail categories & search
- **Parent Epic:** #33
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ui, phase-4`
- **Target Files:** `src/renderer/pages/settings.tsx`
- **Acceptance Criteria:** Searchable settings across General, Appearance, Privacy, AI, Shortcuts, Advanced.

### Add Keyboard Shortcut remapper UI in Settings with conflict detection
- **Parent Epic:** #33
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ux, phase-4`
- **Target Files:** `src/renderer/pages/settings-shortcuts.tsx`
- **Acceptance Criteria:** Let users rebind any shortcut and warn on collisions.

### Implement CSS-variable Theme Engine (Dark, Light, System, OLED Black, Nord)
- **Parent Epic:** #34
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ui, phase-4`
- **Target Files:** `src/renderer/themes/engine.ts`
- **Acceptance Criteria:** Instant theme switching with native OS dark-mode synchronization.

### Add Custom Accent Color & User Theme JSON import/export
- **Parent Epic:** #34
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ui, phase-4`
- **Target Files:** `src/renderer/themes/custom.ts`
- **Acceptance Criteria:** Allow custom color tokens and community theme sharing.

### Implement rich Page Context Menu (Open in Tab/Peek/Burner, Copy Clean Link)
- **Parent Epic:** #35
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, renderer, phase-4`
- **Target Files:** `src/main/menus/page-context.ts`
- **Acceptance Criteria:** Strip tracking params (utm_*, fbclid) on 'Copy Clean Link'.

### Implement Image/Media/Selection Context Menus (Save, Search, Summarize)
- **Parent Epic:** #35
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, renderer, phase-4`
- **Target Files:** `src/main/menus/selection-context.ts`
- **Acceptance Criteria:** Context-aware actions for selected text, images, and links.

### Build Toolbar & Chrome Layout Customizer (compact/normal density, button order)
- **Parent Epic:** #36
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ui, phase-4`
- **Target Files:** `src/renderer/chrome/customizer.ts`
- **Acceptance Criteria:** Show/hide toolbar buttons and switch compact vs. comfortable density.

### Implement Per-Site Zoom memory & Page Zoom controls (Ctrl+ / Ctrl- / Ctrl+0)
- **Parent Epic:** #36
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, renderer, phase-4`
- **Target Files:** `src/main/navigation/zoom.ts`
- **Acceptance Criteria:** Persist zoom level per origin in SQLite.

### Build In-Page Find Bar (Ctrl+F) with match count, regex toggle & highlight
- **Parent Epic:** #36
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, main-process, phase-4`
- **Target Files:** `src/renderer/find-bar/`
- **Acceptance Criteria:** Fast webContents.findInPage integration with case/regex options.

### Add smooth window vibrancy/mica/acrylic backdrop support on Windows & macOS
- **Parent Epic:** #34
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, ui, phase-4`
- **Target Files:** `src/main/window/vibrancy.ts`
- **Acceptance Criteria:** Optional native translucent sidebar/titlebar effects.

### Write Phase 4 E2E & unit tests for NTP, Settings, Themes, and Find Bar
- **Parent Epic:** #33
- **State:** PLANNED / ROADMAP
- **Labels:** `testing, phase-4`
- **Target Files:** `tests/ux/`
- **Acceptance Criteria:** Verify theme persistence, shortcut remapping, and find-in-page.


