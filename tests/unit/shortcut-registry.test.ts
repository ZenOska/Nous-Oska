import { describe, expect, it, vi } from 'vitest';
import { KeyboardShortcutRegistry } from '../../src/main/shortcuts/registry.js';

describe('KeyboardShortcutRegistry (#38)', () => {
  it('normalizes accelerators, detects conflicts, and dispatches handlers', () => {
    const reg = new KeyboardShortcutRegistry();
    const newTab = vi.fn();
    const reopen = vi.fn();

    reg.register({
      id: 'tab.new',
      accelerator: 'ctrl + t',
      description: 'New Tab',
      handler: newTab,
    });

    reg.register({
      id: 'tab.reopen',
      accelerator: 'Cmd+Shift+t',
      description: 'Reopen Closed Tab',
      handler: reopen,
    });

    expect(() =>
      reg.register({
        id: 'tab.conflict',
        accelerator: 'Control+T',
        description: 'Conflict',
        handler: vi.fn(),
      }),
    ).toThrow(/Shortcut conflict/);

    expect(reg.dispatch('CommandOrControl+T')).toBe(true);
    expect(newTab).toHaveBeenCalledTimes(1);

    expect(reg.dispatch('ctrl+shift+T')).toBe(true);
    expect(reopen).toHaveBeenCalledTimes(1);

    expect(reg.unregister('tab.new')).toBe(true);
    expect(reg.dispatch('Ctrl+T')).toBe(false);
  });
});
