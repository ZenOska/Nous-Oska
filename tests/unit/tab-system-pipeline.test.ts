import { describe, expect, it } from 'vitest';
import { TabManager } from '../../src/renderer/tabs/tab-manager.js';

describe('Tab System Pipeline (#73)', () => {
  it('maintains consistent state across create, switch, update, and close sequences', () => {
    const tm = new TabManager();
    const events: string[] = [];
    const unsub = tm.subscribe((tab, ev) => events.push(`${ev}:${tab.id}`));

    const t1 = tm.createTab('https://one.test', 'One');
    const t2 = tm.createTab('https://two.test', 'Two');
    const t3 = tm.createTab('https://three.test', 'Three');

    tm.switchTab(t1.id);
    tm.updateTab(t1.id, { title: 'Updated One' });
    expect(tm.getActiveTab()?.title).toBe('Updated One');

    tm.closeTab(t1.id);
    expect([t2.id, t3.id]).toContain(tm.getActiveTabId());

    tm.closeTab(t2.id);
    expect(tm.getActiveTabId()).toBe(t3.id);

    tm.closeTab(t3.id);
    expect(tm.getAllTabs()).toHaveLength(1);
    expect(tm.getActiveTab()?.url).toBe('about:blank');
    expect(events.length).toBeGreaterThan(5);
    unsub();
  });
});
