import { describe, expect, it, vi } from 'vitest';
import type { Rectangle, WebContents } from 'electron';
import { TabManager } from '../../src/renderer/tabs/tab-manager.js';
import { TabViewRegistry, type IsolatedTabView } from '../../src/main/window/tab-view.js';

function makeMockView() {
  return {
    setBounds: vi.fn((_bounds: Rectangle) => undefined),
    setVisible: vi.fn((_visible: boolean) => undefined),
    webContents: {
      isDestroyed: vi.fn(() => false),
      close: vi.fn(),
    } as unknown as WebContents & { close: () => void },
  } satisfies IsolatedTabView;
}

describe('TabManager lifecycle & adjacent focus rules (#12)', () => {
  it('transfers focus to right adjacent tab on close, or left at boundary', () => {
    const tm = new TabManager();
    const t1 = tm.createTab('https://one.test', 'One');
    const t2 = tm.createTab('https://two.test', 'Two');
    const t3 = tm.createTab('https://three.test', 'Three');

    tm.switchTab(t2.id);
    tm.closeTab(t2.id);
    expect(tm.getActiveTabId()).toBe(t3.id);

    tm.closeTab(t3.id);
    expect(tm.getActiveTabId()).toBe(t1.id);
  });

  it('spawns a new default tab when closing the last tab', () => {
    const tm = new TabManager();
    const t1 = tm.createTab('https://only.test', 'Only');
    tm.closeTab(t1.id);

    expect(tm.getAllTabs()).toHaveLength(1);
    expect(tm.getActiveTab()?.url).toBe('about:blank');
  });

  it('supports cycling with switchNextTab, switchPrevTab, and switchTabByIndex', () => {
    const tm = new TabManager();
    const t1 = tm.createTab('https://1.test', '1');
    const t2 = tm.createTab('https://2.test', '2');
    const t3 = tm.createTab('https://3.test', '3');

    tm.switchTab(t1.id);
    expect(tm.switchNextTab()?.id).toBe(t2.id);
    expect(tm.switchPrevTab()?.id).toBe(t1.id);
    expect(tm.switchPrevTab()?.id).toBe(t3.id);
    expect(tm.switchTabByIndex(1)?.id).toBe(t2.id);
    expect(tm.switchTabByIndex(99)).toBeNull();
  });
});

describe('TabViewRegistry view isolation (#12 / #98)', () => {
  it('creates isolated views, syncs bounds, switches visibility, and disposes cleanly', () => {
    const created = new Map<string, ReturnType<typeof makeMockView>>();
    const registry = new TabViewRegistry((tabId) => {
      const v = makeMockView();
      created.set(tabId, v);
      return v;
    });

    registry.createTabView('t1', true);
    registry.createTabView('t2', true);

    expect(registry.getViewCount()).toBe(2);
    expect(registry.getActiveTabId()).toBe('t2');
    expect(created.get('t1')?.setVisible).toHaveBeenLastCalledWith(false);
    expect(created.get('t2')?.setVisible).toHaveBeenLastCalledWith(true);

    registry.resizeAll({ x: 0, y: 40, width: 1440, height: 860 });
    expect(created.get('t1')?.setBounds).toHaveBeenLastCalledWith({
      x: 0,
      y: 40,
      width: 1440,
      height: 860,
    });

    registry.closeTabView('t2');
    expect(created.get('t2')?.webContents.close).toHaveBeenCalledTimes(1);
    expect(registry.getActiveTabId()).toBe('t1');

    registry.destroyAll();
    expect(registry.getViewCount()).toBe(0);
  });
});
