export interface FtsHistoryDocument {
  id: string;
  url: string;
  title: string;
  lastVisitedAt: number;
  visitCount: number;
}

export interface FtsSearchOptions {
  limit?: number;
  fromMs?: number;
  toMs?: number;
}

/**
 * Inverted-index full-text history search and retention service,
 * mirroring SQLite FTS5 prefix/token matching and range/age pruning.
 */
export class HistoryFtsService {
  private readonly docs: Map<string, FtsHistoryDocument> = new Map();
  private readonly invertedIndex: Map<string, Set<string>> = new Map();

  public upsert(doc: FtsHistoryDocument): void {
    if (this.docs.has(doc.id)) {
      this.removeFromIndex(doc.id);
    }
    this.docs.set(doc.id, { ...doc });
    for (const token of this.tokenize(`${doc.title} ${doc.url}`)) {
      let bucket = this.invertedIndex.get(token);
      if (!bucket) {
        bucket = new Set();
        this.invertedIndex.set(token, bucket);
      }
      bucket.add(doc.id);
    }
  }

  public search(query: string, options: FtsSearchOptions = {}): FtsHistoryDocument[] {
    const limit = options.limit ?? 50;
    const tokens = this.tokenize(query);
    let candidateIds: Set<string>;

    if (tokens.length === 0) {
      candidateIds = new Set(this.docs.keys());
    } else {
      const sets = tokens.map((tok) => this.matchPrefix(tok));
      sets.sort((a, b) => a.size - b.size);
      candidateIds = new Set(sets[0]);
      for (let i = 1; i < sets.length; i++) {
        for (const id of Array.from(candidateIds)) {
          if (!sets[i].has(id)) candidateIds.delete(id);
        }
      }
    }

    const results: FtsHistoryDocument[] = [];
    for (const id of candidateIds) {
      const doc = this.docs.get(id);
      if (!doc) continue;
      if (typeof options.fromMs === 'number' && doc.lastVisitedAt < options.fromMs) continue;
      if (typeof options.toMs === 'number' && doc.lastVisitedAt > options.toMs) continue;
      results.push({ ...doc });
    }

    return results
      .sort((a, b) => b.lastVisitedAt - a.lastVisitedAt || b.visitCount - a.visitCount)
      .slice(0, limit);
  }

  public pruneOlderThan(cutoffMs: number): number {
    let removed = 0;
    for (const [id, doc] of Array.from(this.docs.entries())) {
      if (doc.lastVisitedAt < cutoffMs) {
        this.removeFromIndex(id);
        this.docs.delete(id);
        removed++;
      }
    }
    return removed;
  }

  public clearRange(fromMs: number, toMs: number): number {
    let removed = 0;
    for (const [id, doc] of Array.from(this.docs.entries())) {
      if (doc.lastVisitedAt >= fromMs && doc.lastVisitedAt <= toMs) {
        this.removeFromIndex(id);
        this.docs.delete(id);
        removed++;
      }
    }
    return removed;
  }

  public size(): number {
    return this.docs.size;
  }

  private matchPrefix(prefix: string): Set<string> {
    const matched = new Set<string>();
    for (const [token, ids] of this.invertedIndex.entries()) {
      if (token.startsWith(prefix)) {
        for (const id of ids) matched.add(id);
      }
    }
    return matched;
  }

  private removeFromIndex(docId: string): void {
    for (const [token, ids] of Array.from(this.invertedIndex.entries())) {
      ids.delete(docId);
      if (ids.size === 0) {
        this.invertedIndex.delete(token);
      }
    }
  }

  private tokenize(text: string): string[] {
    return text
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter(Boolean);
  }
}
