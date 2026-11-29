import { describe, expect, it } from 'vitest';
import { cleanTrackingParams } from '../../src/main/privacy/url-cleaner.js';

describe('cleanTrackingParams (#58)', () => {
  it('strips tracking query params while preserving functional params and hash', () => {
    const dirty = 'https://nous.dev/post?id=42&utm_source=x&utm_medium=social&fbclid=123&gclid=99#top';
    expect(cleanTrackingParams(dirty)).toBe('https://nous.dev/post?id=42#top');
  });

  it('returns non-http or invalid URLs untouched without throwing', () => {
    expect(cleanTrackingParams('about:blank')).toBe('about:blank');
    expect(cleanTrackingParams('not a url')).toBe('not a url');
  });
});
