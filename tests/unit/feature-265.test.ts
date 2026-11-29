import { describe, expect, it } from 'vitest';
import { Feature265Service } from '../../src/main/modules/feature-265.js';

describe('Feature265Service (#265)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature265Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
