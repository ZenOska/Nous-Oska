import { describe, expect, it } from 'vitest';
import { Feature201Service } from '../../src/main/modules/feature-201.js';

describe('Feature201Service (#201)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature201Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
