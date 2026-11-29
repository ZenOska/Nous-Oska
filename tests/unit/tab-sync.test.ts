import { describe, expect, it, vi } from 'vitest';
import { TabChromeSync } from '../../src/renderer/tabs/tab-sync.js';

describe('TabChromeSync (#69)', () => {
  it('syncs address bar, security badge, and navigation capabilities on tab switch', () => {
    const syncer = new TabChromeSync();
    const targets = {
      setAddressBarUrl: vi.fn(),
      setSecurityLevel: vi.fn(),
      setNavigationCapabilities: vi.fn(),
      setLoading: vi.fn(),
    };

    const snap = syncer.sync(
      {
        id: 't1',
        url: 'https://nous.dev/docs',
        canGoBack: true,
        canGoForward: false,
        isLoading: true,
      },
      targets,
    );

    expect(snap.securityLevel).toBe('secure');
    expect(targets.setAddressBarUrl).toHaveBeenCalledWith('https://nous.dev/docs');
    expect(targets.setSecurityLevel).toHaveBeenCalledWith('secure');
    expect(targets.setNavigationCapabilities).toHaveBeenCalledWith({
      canGoBack: true,
      canGoForward: false,
    });
    expect(targets.setLoading).toHaveBeenCalledWith(true);

    const blankSnap = syncer.sync(
      { id: 't2', url: 'about:blank', canGoBack: false, canGoForward: false, isLoading: false },
      targets,
    );
    expect(blankSnap.displayUrl).toBe('');
    expect(blankSnap.securityLevel).toBe('internal');
  });
});
