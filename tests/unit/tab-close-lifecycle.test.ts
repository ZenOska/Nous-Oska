import { describe, expect, it, vi } from 'vitest';
import {
  TabCloseLifecycle,
  type TabLifecycleTarget,
} from '../../src/renderer/tabs/close-lifecycle.js';

describe('TabCloseLifecycle (#70)', () => {
  it('disposes WebContents, protects pinned tabs unless forced, and transfers focus', () => {
    const lifecycle = new TabCloseLifecycle();
    const d1 = vi.fn();
    const d2 = vi.fn();
    const d3 = vi.fn();

    const tabs: TabLifecycleTarget[] = [
      { id: 't1', pinned: true, destroyWebContents: d1 },
      { id: 't2', destroyWebContents: d2 },
      { id: 't3', destroyWebContents: d3 },
    ];

    expect(lifecycle.close(tabs, 't1', 't2', false)).toBeNull();
    expect(d1).not.toHaveBeenCalled();

    const res = lifecycle.close(tabs, 't2', 't2');
    expect(res).toEqual({
      closedId: 't2',
      nextActiveId: 't3',
      shouldSpawnDefaultTab: false,
    });
    expect(d2).toHaveBeenCalledTimes(1);

    const last = lifecycle.close([{ id: 'only', destroyWebContents: d3 }], 'only', 'only');
    expect(last).toEqual({
      closedId: 'only',
      nextActiveId: null,
      shouldSpawnDefaultTab: true,
    });
  });
});
