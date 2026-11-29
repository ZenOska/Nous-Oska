import { describe, expect, it } from 'vitest';
import { HistoryFtsService } from '../../src/main/history/fts.js';

describe('HistoryFtsService (#74)', () => {
  it('indexes documents, supports prefix FTS queries, and prunes by age/range', () => {
    const fts = new HistoryFtsService();
    fts.upsert({
      id: 'h1',
      url: 'https://doc.rust-lang.org/book/ch04.html',
      title: 'Understanding Ownership - The Rust Programming Language',
      lastVisitedAt: 1000,
      visitCount: 3,
    });
    fts.upsert({
      id: 'h2',
      url: 'https://www.electronjs.org/docs/latest/api/web-contents-view',
      title: 'WebContentsView | Electron',
      lastVisitedAt: 2000,
      visitCount: 5,
    });

    const rustHits = fts.search('rust owner');
    expect(rustHits).toHaveLength(1);
    expect(rustHits[0].id).toBe('h1');

    expect(fts.pruneOlderThan(1500)).toBe(1);
    expect(fts.size()).toBe(1);

    expect(fts.clearRange(1500, 2500)).toBe(1);
    expect(fts.size()).toBe(0);
  });
});
