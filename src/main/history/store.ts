export interface HistoryEntry {
  id: string;
  url: string;
  title: string;
  visitCount: number;
  lastVisitedAt: number;
}

/**
 * Manages browsing history persistence, visit deduplication,
 * token/substring search, and range/domain deletion.
 */
export class HistoryStore {
  private readonly entriesByUrl: Map<string, HistoryEntry> = new Map();
  private nextId = 1;

  public recordVisit(url: string, title: string, visitedAt: number = Date.now()): HistoryEntry | null {
    if (!this.isRecordableUrl(url)) {
      return null;
    }

    const existing = this.entriesByUrl.get(url);
    if (existing) {
      existing.visitCount += 1;
      existing.lastVisitedAt = Math.max(existing.lastVisitedAt, visitedAt);
      if (title.trim()) {
        existing.title = title.trim();
      }
      return { ...existing };
    }

    const entry: HistoryEntry = {
      id: `hist-${this.nextId++}`,
      url,
      title: title.trim() || url,
      visitCount: 1,
      lastVisitedAt: visitedAt,
    };
    this.entriesByUrl.set(url, entry);
    return { ...entry };
  }

  public search(query: string, limit = 50): HistoryEntry[] {
    const tokens = query
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);

    const all = Array.from(this.entriesByUrl.values());
    const matched =
      tokens.length === 0
        ? all
        : all.filter((entry) => {
            const haystack = `${entry.title} ${entry.url}`.toLowerCase();
            return tokens.every((tok) => haystack.includes(tok));
          });

    return matched
      .sort((a, b) => b.lastVisitedAt - a.lastVisitedAt)
      .slice(0, limit)
      .map((e) => ({ ...e }));
  }

  public deleteById(id: string): boolean {
    for (const [url, entry] of this.entriesByUrl.entries()) {
      if (entry.id === id) {
        return this.entriesByUrl.delete(url);
      }
    }
    return false;
  }

  public deleteByDomain(hostname: string): number {
    const target = hostname.toLowerCase();
    let removed = 0;
    for (const url of Array.from(this.entriesByUrl.keys())) {
      try {
        if (new URL(url).hostname.toLowerCase() === target) {
          this.entriesByUrl.delete(url);
          removed++;
        }
      } catch {
        // ignore invalid URLs
      }
    }
    return removed;
  }

  public deleteRange(fromMs: number, toMs: number): number {
    let removed = 0;
    for (const [url, entry] of Array.from(this.entriesByUrl.entries())) {
      if (entry.lastVisitedAt >= fromMs && entry.lastVisitedAt <= toMs) {
        this.entriesByUrl.delete(url);
        removed++;
      }
    }
    return removed;
  }

  public size(): number {
    return this.entriesByUrl.size;
  }

  private isRecordableUrl(url: string): boolean {
    try {
      const parsed = new URL(url);
      return parsed.protocol === 'https:' || parsed.protocol === 'http:';
    } catch {
      return false;
    }
  }
}
