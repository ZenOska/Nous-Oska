# Phase 7: AI & Semantic Intelligence (PR-Sized Issues)

Granular PR-sized implementation issues breaking down Phase 7 epics (#48–#52).

---

### Issue #179: Build collapsible & resizable AI Sidebar docked right (Ctrl+Shift+A)
- **Parent Epic:** #48
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ui, phase-7`
- **Target Files:** `src/renderer/ai/sidebar.tsx`
- **Acceptance Criteria:** Smoothly resize main WebContentsView bounds alongside AI Sidebar.

### Issue #180: Build streaming Markdown chat UI with syntax highlighting & code copy buttons
- **Parent Epic:** #48
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ui, phase-7`
- **Target Files:** `src/renderer/ai/chat-view.tsx`
- **Acceptance Criteria:** Render streaming tokens, tables, LaTeX, and copyable code blocks.

### Issue #181: Persist AI conversation threads per tab/workspace in SQLite
- **Parent Epic:** #48
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, storage, phase-7`
- **Target Files:** `src/main/ai/thread-store.ts`
- **Acceptance Criteria:** Resume past AI chats cleanly across restarts.

### Issue #182: Design unified LLMProvider interface (streaming, tool-use, token count, abort)
- **Parent Epic:** #48
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, ai, phase-7`
- **Target Files:** `src/main/ai/provider.ts`
- **Acceptance Criteria:** Common adapter for Ollama, llama.cpp, OpenAI, Anthropic, and Gemini.

### Issue #183: Implement BYOK API key vault integration & per-provider model selector
- **Parent Epic:** #48
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, security, phase-7`
- **Target Files:** `src/main/ai/credentials.ts`
- **Acceptance Criteria:** Encrypt user API keys via OS safeStorage; zero telemetry.

### Issue #184: Implement Ollama local model auto-discovery & health-check bridge
- **Parent Epic:** #52
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, ai, phase-7`
- **Target Files:** `src/main/ai/providers/ollama.ts`
- **Acceptance Criteria:** Detect local Ollama models automatically and stream responses.

### Issue #185: Add OpenAI-compatible custom endpoint support (LM Studio, vLLM, LocalAI)
- **Parent Epic:** #52
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, ai, phase-7`
- **Target Files:** `src/main/ai/providers/openai-compat.ts`
- **Acceptance Criteria:** Configure any local or self-hosted base URL.

### Issue #186: Add embedded llama.cpp / WebGPU fallback runtime option for zero-setup local AI
- **Parent Epic:** #52
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, ai, phase-7`
- **Target Files:** `src/main/ai/providers/embedded.ts`
- **Acceptance Criteria:** Optional downloadable quantized model runner with VRAM/RAM guard.

### Issue #187: Build Active Page Content Extractor (DOM -> clean Markdown + metadata + headings)
- **Parent Epic:** #49
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, ai, phase-7`
- **Target Files:** `src/main/ai/page-extractor.ts`
- **Acceptance Criteria:** Extract clean structured text from active tab without ads/nav noise.

### Issue #188: Implement 1-click Page Summarization modes (TL;DR, Key Bullets, Technical Deep-Dive)
- **Parent Epic:** #49
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ai, phase-7`
- **Target Files:** `src/renderer/ai/summarize.ts`
- **Acceptance Criteria:** Instant structured summaries with reading-time saved indicator.

### Issue #189: Add YouTube / Video Transcript extraction for instant video summarization
- **Parent Epic:** #49
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, ai, phase-7`
- **Target Files:** `src/main/ai/video-transcript.ts`
- **Acceptance Criteria:** Fetch captions/transcripts on video pages for timestamped summaries.

### Issue #190: Implement token-aware text chunker & in-tab RAG context retriever
- **Parent Epic:** #50
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, ai, phase-7`
- **Target Files:** `src/main/ai/rag.ts`
- **Acceptance Criteria:** Handle long PDFs/docs by retrieving top-k relevant chunks.

### Issue #191: Build Page Q&A with clickable passage citations & scroll-to-highlight
- **Parent Epic:** #50
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ai, phase-7`
- **Target Files:** `src/renderer/ai/citations.tsx`
- **Acceptance Criteria:** Clicking a citation scrolls the page to the exact quoted sentence.

### Issue #192: Add 'Ask About Selection' floating mini-pill on text highlight
- **Parent Epic:** #50
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ux, phase-7`
- **Target Files:** `src/renderer/ai/selection-pill.tsx`
- **Acceptance Criteria:** Highlight text on any page -> Explain, Translate, Simplify, or Critique.

### Issue #193: Build Smart Search query parser combining History, Bookmarks, Open Tabs & AI
- **Parent Epic:** #51
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, ai, phase-7`
- **Target Files:** `src/main/ai/smart-search.ts`
- **Acceptance Criteria:** Natural-language search over browser state.

### Issue #194: Add PDF text extraction pipeline for local & web PDFs in AI Q&A
- **Parent Epic:** #51
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, ai, phase-7`
- **Target Files:** `src/main/ai/pdf-extractor.ts`
- **Acceptance Criteria:** Chat with research papers and PDFs opened in Nous.

### Issue #195: Add AI Prompt Library & custom slash commands (/explain, /eli5, /extract)
- **Parent Epic:** #48
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, ai, phase-7`
- **Target Files:** `src/renderer/ai/prompts.ts`
- **Acceptance Criteria:** User-editable reusable prompt templates.

### Issue #196: Implement AI Context Transparency Badge (shows exact bytes/domain sent)
- **Parent Epic:** #48
- **State:** PLANNED / ROADMAP
- **Labels:** `renderer, privacy, phase-7`
- **Target Files:** `src/renderer/ai/context-badge.tsx`
- **Acceptance Criteria:** User always sees whether context stays 100% local or goes to a chosen API.

### Issue #197: Add strict Private Tab AI guard (block cloud AI in Private/Burner tabs by default)
- **Parent Epic:** #52
- **State:** PLANNED / ROADMAP
- **Labels:** `main-process, privacy, phase-7`
- **Target Files:** `src/main/ai/privacy-guard.ts`
- **Acceptance Criteria:** Prevent accidental cloud leakage from incognito/burner tabs.

### Issue #198: Write Phase 7 unit & mock-stream tests for AI providers, chunker & extractor
- **Parent Epic:** #48
- **State:** PLANNED / ROADMAP
- **Labels:** `testing, ai, phase-7`
- **Target Files:** `tests/ai/`
- **Acceptance Criteria:** Verify streaming abort, privacy guard, and Markdown extraction.

