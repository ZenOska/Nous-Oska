import { describe, expect, it } from 'vitest';
import { HttpsUpgradePolicy } from '../../src/main/security/https-upgrade.js';

describe('HttpsUpgradePolicy (#63)', () => {
  it('upgrades non-local http URLs and respects localhost and host bypasses', () => {
    const policy = new HttpsUpgradePolicy(true);

    expect(policy.resolveUrl('http://example.com/path?a=1')).toEqual({
      url: 'https://example.com/path?a=1',
      upgraded: true,
    });
    expect(policy.resolveUrl('http://localhost:3000/app')).toEqual({
      url: 'http://localhost:3000/app',
      upgraded: false,
    });
    expect(policy.resolveUrl('http://127.0.0.1:8080')).toEqual({
      url: 'http://127.0.0.1:8080',
      upgraded: false,
    });

    policy.allowHttpForHost('legacy.internal');
    expect(policy.resolveUrl('http://legacy.internal/login')).toEqual({
      url: 'http://legacy.internal/login',
      upgraded: false,
    });

    policy.revokeHttpBypass('legacy.internal');
    expect(policy.resolveUrl('http://legacy.internal/login').upgraded).toBe(true);
  });
});
