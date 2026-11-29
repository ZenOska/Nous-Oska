import { describe, expect, it } from 'vitest';
import { HistoryPageViewModel } from '../../src/renderer/pages/history-view.js';

describe('HistoryPageViewModel (#75)', () => {
  it('groups history entries into Today, Yesterday, and older ISO dates with search filter', () => {
    const vm = new HistoryPageViewModel();
    const now = Date.UTC(2026, 10, 29, 12, 0, 0);
    const yesterday = now - 24 * 60 * 60 * 1000;
    const older = now - 5 * 24 * 60 * 60 * 1000;

    const entries = [
      { id: '1', url: 'https://nous.dev', title: 'Nous Browser', lastVisitedAt: now },
      { id: '2', url: 'https://rust-lang.org', title: 'Rust', lastVisitedAt: yesterday },
      { id: '3', url: 'https://vitest.dev', title: 'Vitest', lastVisitedAt: older },
    ];

    const grouped = vm.groupByDate(entries, now);
    expect(grouped.map((g) => g.label)).toEqual(['Today', 'Yesterday', '2026-11-24']);

    const filtered = vm.filterAndGroup(entries, 'nous', now);
    expect(filtered).toHaveLength(1);
    expect(filtered[0].entries[0].id).toBe('1');
  });
});
