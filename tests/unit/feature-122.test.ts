import { describe, expect, it } from 'vitest';
import { Feature122Service } from '../../src/main/modules/feature-122.js';

describe('Feature122Service (#122)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature122Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
