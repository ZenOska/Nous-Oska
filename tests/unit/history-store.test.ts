import { describe, expect, it } from 'vitest';
import { HistoryStore } from '../../src/main/history/store.js';

describe('HistoryStore (#45)', () => {
  it('records visits, deduplicates by URL, and searches case-insensitively', () => {
    const store = new HistoryStore();
    expect(store.recordVisit('about:blank', 'New Tab', 100)).toBeNull();

    const first = store.recordVisit('https://nous.dev/docs', 'Nous Docs', 1000);
    expect(first?.visitCount).toBe(1);

    const second = store.recordVisit('https://nous.dev/docs', 'Nous Documentation', 2000);
    expect(second?.visitCount).toBe(2);
    expect(second?.title).toBe('Nous Documentation');

    store.recordVisit('https://example.org/blog', 'Example Blog', 1500);
    const hits = store.search('nous documentation');
    expect(hits).toHaveLength(1);
    expect(hits[0].url).toBe('https://nous.dev/docs');
  });

  it('supports deletion by id, domain, and time range', () => {
    const store = new HistoryStore();
    const a = store.recordVisit('https://a.test/1', 'A1', 1000)!;
    store.recordVisit('https://a.test/2', 'A2', 2000);
    store.recordVisit('https://b.test/1', 'B1', 3000);

    expect(store.deleteById(a.id)).toBe(true);
    expect(store.deleteByDomain('a.test')).toBe(1);
    expect(store.deleteRange(2500, 3500)).toBe(1);
    expect(store.size()).toBe(0);
  });
});
