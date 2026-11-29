import { describe, expect, it } from 'vitest';
import { BookmarksBarController } from '../../src/renderer/bookmarks/bar.js';

describe('BookmarksBarController (#76)', () => {
  it('toggles visibility and handles one-click omnibox star toggling', () => {
    const bar = new BookmarksBarController();
    expect(bar.isVisible()).toBe(true);
    expect(bar.toggleVisible()).toBe(false);

    const added = bar.toggleStar('https://nous.dev', 'Nous Browser');
    expect(added.starred).toBe(true);
    expect(bar.isStarred('https://nous.dev')).toBe(true);
    expect(bar.getItems()).toHaveLength(1);

    const removed = bar.toggleStar('https://nous.dev', 'Nous Browser');
    expect(removed.starred).toBe(false);
    expect(bar.isStarred('https://nous.dev')).toBe(false);
    expect(bar.getItems()).toHaveLength(0);
  });
});
