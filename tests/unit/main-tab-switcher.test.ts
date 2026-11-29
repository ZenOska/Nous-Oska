import { describe, expect, it, vi } from 'vitest';
import { TabSwitcher, type SwitchableTabTarget } from '../../src/main/tabs/switcher.js';

function makeTarget(id: string, url: string) {
  return {
    id,
    url,
    title: id,
    canGoBack: id === 't2',
    canGoForward: false,
    focusWebContents: vi.fn(() => undefined),
    setVisible: vi.fn((_visible: boolean) => undefined),
  } satisfies SwitchableTabTarget;
}

describe('TabSwitcher (#21)', () => {
  it('switches active tab, toggles visibility, restores focus, and emits switch events', () => {
    const switcher = new TabSwitcher();
    const t1 = makeTarget('t1', 'https://one.test');
    const t2 = makeTarget('t2', 'https://two.test');
    const listener = vi.fn();

    switcher.register(t1);
    switcher.register(t2);
    const unsub = switcher.onSwitch(listener);

    expect(switcher.switchTo('t1')).toBe(t1);
    expect(t1.setVisible).toHaveBeenCalledWith(true);
    expect(t1.focusWebContents).toHaveBeenCalledTimes(1);

    expect(switcher.switchTo('t2')).toBe(t2);
    expect(t1.setVisible).toHaveBeenCalledWith(false);
    expect(t2.setVisible).toHaveBeenCalledWith(true);
    expect(switcher.getActiveTabId()).toBe('t2');
    expect(listener).toHaveBeenLastCalledWith(
      expect.objectContaining({ previousTabId: 't1', activeTab: t2 }),
    );

    expect(switcher.switchTo('missing')).toBeNull();
    unsub();
  });
});
