import { describe, expect, it, vi } from 'vitest';
import {
  TabContextMenuBuilder,
  type TabContextTarget,
} from '../../src/renderer/tabs/context-menu.js';

describe('TabContextMenuBuilder (#39)', () => {
  it('computes enabled states and dynamic pin/mute labels', () => {
    const builder = new TabContextMenuBuilder();
    const tabs: TabContextTarget[] = [
      { id: 't1', pinned: true, muted: false },
      { id: 't2', pinned: false, muted: true },
    ];

    const firstMenu = builder.build(tabs, 't1');
    expect(firstMenu.find((i) => i.action === 'toggle-pin')?.label).toBe('Unpin Tab');
    expect(firstMenu.find((i) => i.action === 'close-others')?.enabled).toBe(true);
    expect(firstMenu.find((i) => i.action === 'close-to-right')?.enabled).toBe(true);

    const lastMenu = builder.build(tabs, 't2');
    expect(lastMenu.find((i) => i.action === 'toggle-mute')?.label).toBe('Unmute Tab');
    expect(lastMenu.find((i) => i.action === 'close-to-right')?.enabled).toBe(false);

    const singleMenu = builder.build([tabs[0]], 't1');
    expect(singleMenu.find((i) => i.action === 'close-others')?.enabled).toBe(false);
    expect(builder.build(tabs, 'missing')).toEqual([]);
  });

  it('dispatches selected actions to handlers', () => {
    const builder = new TabContextMenuBuilder();
    const closeOthers = vi.fn();
    expect(builder.dispatch('close-others', 't1', { closeOthers })).toBe(true);
    expect(closeOthers).toHaveBeenCalledWith('t1');
  });
});
