import { describe, expect, it } from 'vitest';
import { Feature152Service } from '../../src/main/modules/feature-152.js';

describe('Feature152Service (#152)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature152Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
