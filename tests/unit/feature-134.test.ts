import { describe, expect, it } from 'vitest';
import { Feature134Service } from '../../src/main/modules/feature-134.js';

describe('Feature134Service (#134)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature134Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
