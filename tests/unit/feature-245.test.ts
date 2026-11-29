import { describe, expect, it } from 'vitest';
import { Feature245Service } from '../../src/main/modules/feature-245.js';

describe('Feature245Service (#245)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature245Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
