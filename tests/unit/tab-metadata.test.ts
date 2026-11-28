import { describe, expect, it } from 'vitest';
import { TabMetadataResolver } from '../../src/main/tabs/metadata.js';

describe('TabMetadataResolver (#32)', () => {
  it('strips control characters, collapses whitespace, and truncates long titles', () => {
    const resolver = new TabMetadataResolver(20);
    expect(resolver.sanitizeTitle("  Hello\t\n\x07  World  ")).toBe('Hello World');
    const long = resolver.sanitizeTitle('A very long page title that exceeds limit');
    expect(long.length).toBeLessThanOrEqual(20);
    expect(long.endsWith('…')).toBe(true);
  });

  it('falls back to hostname or New Tab when title is empty', () => {
    const resolver = new TabMetadataResolver();
    expect(resolver.resolveTitle('', 'https://docs.nous.dev/guide')).toBe('docs.nous.dev');
    expect(resolver.resolveTitle('   ', 'about:blank')).toBe('New Tab');
    expect(resolver.resolveTitle(undefined, 'not-a-url')).toBe('New Tab');
  });
});
