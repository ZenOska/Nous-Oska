import { describe, expect, it, vi } from 'vitest';
import {
  PreferencesStore,
  SearchEngineRegistry,
} from '../../src/main/preferences/store.js';

describe('PreferencesStore & SearchEngineRegistry (#52)', () => {
  it('stores typed preferences and notifies live subscribers', () => {
    const store = new PreferencesStore();
    const listener = vi.fn();
    const unsub = store.subscribe(listener);

    expect(store.get('httpsOnly')).toBe(true);
    store.update({ theme: 'oled', tabLayout: 'vertical' });

    expect(store.get('theme')).toBe('oled');
    expect(store.get('tabLayout')).toBe('vertical');
    expect(listener).toHaveBeenCalledTimes(1);
    unsub();
  });

  it('resolves !bang search overrides and URL-encodes query terms', () => {
    const reg = new SearchEngineRegistry();
    expect(reg.buildSearchUrl('rust async', 'duckduckgo')).toBe(
      'https://duckduckgo.com/?q=rust%20async',
    );
    expect(reg.buildSearchUrl('!br electron webcontents', 'duckduckgo')).toBe(
      'https://search.brave.com/search?q=electron%20webcontents',
    );
  });
});
