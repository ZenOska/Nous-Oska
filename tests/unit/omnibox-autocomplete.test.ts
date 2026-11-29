import { describe, expect, it } from 'vitest';
import { OmniboxAutocompleteEngine } from '../../src/renderer/address-bar/autocomplete.js';

describe('OmniboxAutocompleteEngine (#82)', () => {
  it('ranks open tabs above bookmarks and history, deduplicates URLs, and appends search', () => {
    const engine = new OmniboxAutocompleteEngine();
    const results = engine.suggest(
      'nous',
      [
        { source: 'history', title: 'Nous Docs', url: 'https://docs.nous.dev', visitCount: 10 },
        { source: 'bookmark', title: 'Nous Home', url: 'https://nous.dev' },
        { source: 'open-tab', title: 'Nous Home', url: 'https://nous.dev', tabId: 'tab-2' },
      ],
      (q) => `https://duckduckgo.com/?q=${encodeURIComponent(q)}`,
    );

    expect(results[0].source).toBe('open-tab');
    expect(results[0].tabId).toBe('tab-2');
    expect(results[1].source).toBe('history');
    expect(results[2].source).toBe('search');
    expect(results[2].url).toBe('https://duckduckgo.com/?q=nous');
  });
});
