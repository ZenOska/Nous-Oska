import { describe, expect, it } from 'vitest';
import { TabDragController } from '../../src/renderer/tabs/tab-drag.js';

describe('TabDragController (#68)', () => {
  it('reorders tabs optimistically while isolating pinned and unpinned zones', () => {
    const drag = new TabDragController();
    const tabs = [
      { id: 'p1', pinned: true },
      { id: 'p2', pinned: true },
      { id: 'u1', pinned: false },
      { id: 'u2', pinned: false },
      { id: 'u3', pinned: false },
    ];

    const moveUnpinned = drag.reorder(tabs, 'u3', 0);
    expect(moveUnpinned.moved).toBe(true);
    expect(moveUnpinned.toIndex).toBe(2);
    expect(moveUnpinned.items.map((t) => t.id)).toEqual(['p1', 'p2', 'u3', 'u1', 'u2']);

    const movePinned = drag.reorder(tabs, 'p1', 4);
    expect(movePinned.moved).toBe(true);
    expect(movePinned.toIndex).toBe(1);
    expect(movePinned.items.map((t) => t.id)).toEqual(['p2', 'p1', 'u1', 'u2', 'u3']);

    const missing = drag.reorder(tabs, 'unknown', 1);
    expect(missing.moved).toBe(false);
  });
});
