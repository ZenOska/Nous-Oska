import { describe, expect, it } from 'vitest';
import { validateNavigationUrl } from '../../src/main/navigation/validator.js';

describe('Phase 3 Storage & URL Baseline Suite (#85)', () => {
  it('validates and normalizes recordable HTTP/HTTPS URLs consistently', () => {
    expect(validateNavigationUrl('https://nous.dev/history')).toBe('https://nous.dev/history');
    expect(validateNavigationUrl('http://example.com')).toBe('http://example.com/');
    expect(() => validateNavigationUrl('javascript:alert(1)')).toThrow();
  });
});
