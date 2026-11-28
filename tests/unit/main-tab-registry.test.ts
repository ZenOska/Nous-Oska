import { describe, expect, it, vi } from 'vitest';
import { MainTabRegistry } from '../../src/main/tabs/registry.js';

describe('MainTabRegistry (#20)', () => {
  it('manages concurrent tabs, ordering, and active pointer', () => {
    const registry = new MainTabRegistry(10);
    const listener = vi.fn();
    const unsub = registry.subscribe(listener);

    const a = registry.createTab({ url: 'https://a.test', title: 'A' });
    const b = registry.createTab({ url: 'https://b.test', title: 'B' });
    const c = registry.createTab({ url: 'https://c.test', title: 'C', activate: false });

    expect(registry.getCount()).toBe(3);
    expect(registry.getSnapshot().activeTabId).toBe(b.id);

    expect(registry.reorderTab(c.id, 0)).toBe(true);
    expect(registry.getSnapshot().tabs.map((t) => t.id)).toEqual([c.id, a.id, b.id]);

    registry.removeTab(b.id);
    expect(registry.getSnapshot().activeTabId).toBe(a.id);
    expect(listener).toHaveBeenCalled();

    unsub();
  });

  it('enforces max tab limit and rejects duplicate ids', () => {
    const registry = new MainTabRegistry(2);
    registry.createTab({ id: 't1' });
    expect(() => registry.createTab({ id: 't1' })).toThrow(/Duplicate tab id/);
    registry.createTab({ id: 't2' });
    expect(() => registry.createTab({ id: 't3' })).toThrow(/Maximum tab limit/);
  });
});
