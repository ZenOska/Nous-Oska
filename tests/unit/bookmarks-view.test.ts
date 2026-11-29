import { describe, expect, it } from 'vitest';
import {
  BookmarksManagerViewModel,
  type BookmarksViewNode,
} from '../../src/renderer/pages/bookmarks-view.js';

describe('BookmarksManagerViewModel (#77)', () => {
  it('resolves folder breadcrumbs, filters nodes, and roundtrips JSON export/import', () => {
    const vm = new BookmarksManagerViewModel();
    const nodes: BookmarksViewNode[] = [
      { id: 'f1', parentId: null, type: 'folder', title: 'Engineering' },
      { id: 'f2', parentId: 'f1', type: 'folder', title: 'Browsers' },
      { id: 'b1', parentId: 'f2', type: 'bookmark', title: 'Nous', url: 'https://nous.dev' },
    ];

    expect(vm.getBreadcrumbs(nodes, 'f2').map((b) => b.title)).toEqual([
      'Bookmarks',
      'Engineering',
      'Browsers',
    ]);

    expect(vm.filterNodes(nodes, 'f2', '')).toHaveLength(1);
    expect(vm.filterNodes(nodes, null, 'nous')).toHaveLength(1);

    const exported = vm.exportJson(nodes);
    expect(vm.importJson(exported)).toHaveLength(3);
    expect(vm.importJson('bad-json')).toEqual([]);
  });
});
