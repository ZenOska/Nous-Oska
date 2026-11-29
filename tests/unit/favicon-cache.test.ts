import { describe, expect, it } from 'vitest';
import { FaviconCache } from '../../src/main/tabs/favicon-cache.js';

describe('FaviconCache (#33)', () => {
  it('validates favicon URLs and caches by origin with LRU eviction', () => {
    const cache = new FaviconCache(2, 60_000);

    expect(cache.set('https://a.test/page', 'javascript:alert(1)', 100)).toBe(false);
    expect(cache.set('about:blank', 'https://a.test/ico.png', 100)).toBe(false);

    expect(cache.set('https://a.test/one', 'https://a.test/favicon.ico', 100)).toBe(true);
    expect(cache.set('https://b.test/two', 'data:image/png;base64,AAA', 100)).toBe(true);

    // Touch a.test so b.test becomes LRU
    expect(cache.get('https://a.test/other', 200)).toBe('https://a.test/favicon.ico');

    expect(cache.set('https://c.test/three', 'https://c.test/favicon.svg', 300)).toBe(true);
    expect(cache.size()).toBe(2);
    expect(cache.get('https://b.test/two', 350)).toBeNull();
    expect(cache.get('https://a.test/one', 350)).toBe('https://a.test/favicon.ico');
  });

  it('expires stale entries after TTL', () => {
    const cache = new FaviconCache(10, 1000);
    cache.set('https://ttl.test', 'https://ttl.test/ico.png', 1000);
    expect(cache.get('https://ttl.test', 1500)).toBe('https://ttl.test/ico.png');
    expect(cache.get('https://ttl.test', 2500)).toBeNull();
  });
});
