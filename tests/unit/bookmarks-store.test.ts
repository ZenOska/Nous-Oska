import { describe, expect, it } from 'vitest';
import { BookmarksStore } from '../../src/main/bookmarks/store.js';

describe('BookmarksStore (#46)', () => {
  it('manages nested folders, bookmarks, and prevents circular folder moves', () => {
    const store = new BookmarksStore();
    const root = store.createFolder('Dev');
    const sub = store.createFolder('Rust', root.id);
    const bm = store.addBookmark('Rust Book', 'https://doc.rust-lang.org/book/', sub.id);

    expect(store.getChildren(sub.id)).toHaveLength(1);
    expect(store.getChildren(sub.id)[0].id).toBe(bm.id);

    expect(() => store.moveNode(root.id, sub.id)).toThrow(/Cannot move folder into itself/);
    expect(store.removeNode(root.id)).toBe(true);
    expect(store.getChildren(null)).toHaveLength(0);
  });

  it('exports and imports Netscape HTML bookmark format', () => {
    const store = new BookmarksStore();
    const folder = store.createFolder('Reading');
    store.addBookmark('Nous', 'https://nous.dev', folder.id);

    const html = store.exportNetscapeHtml();
    expect(html).toContain('NETSCAPE-Bookmark-file-1');
    expect(html).toContain('https://nous.dev');

    const target = new BookmarksStore();
    expect(target.importNetscapeHtml(html)).toBe(1);
    expect(target.getChildren(null)[0].url).toBe('https://nous.dev');
  });
});
