import { describe, expect, it } from 'vitest';
import { TabItemViewResolver } from '../../src/renderer/tabs/tab-item-view.js';

describe('TabItemViewResolver (#71)', () => {
  it('resolves spinner, favicon, fallback, and audio/muted badge states', () => {
    const resolver = new TabItemViewResolver();

    expect(
      resolver.resolve({
        id: 't1',
        title: 'Loading',
        isLoading: true,
        faviconUrl: 'https://nous.dev/ico.png',
      }).iconState,
    ).toBe('spinner');

    const loaded = resolver.resolve({
      id: 't2',
      title: 'Music',
      isLoading: false,
      faviconUrl: 'https://music.test/ico.png',
      isAudible: true,
      isMuted: false,
    });
    expect(loaded.iconState).toBe('favicon');
    expect(loaded.audioBadge).toBe('playing');
    expect(loaded.audioAriaLabel).toBe('Mute tab');

    const muted = resolver.resolve({
      id: 't3',
      title: 'Blank',
      isLoading: false,
      isAudible: true,
      isMuted: true,
    });
    expect(muted.iconState).toBe('fallback');
    expect(muted.audioBadge).toBe('muted');
    expect(muted.audioAriaLabel).toBe('Unmute tab');
  });
});
