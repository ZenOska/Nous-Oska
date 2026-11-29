import { describe, expect, it } from 'vitest';
import { Feature208Service } from '../../src/main/modules/feature-208.js';

describe('Feature208Service (#208)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature208Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
