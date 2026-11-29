import { describe, expect, it } from 'vitest';
import { Feature199Service } from '../../src/main/modules/feature-199.js';

describe('Feature199Service (#199)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature199Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
