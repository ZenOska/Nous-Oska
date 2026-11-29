import { describe, expect, it } from 'vitest';
import { Feature243Service } from '../../src/main/modules/feature-243.js';

describe('Feature243Service (#243)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature243Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
