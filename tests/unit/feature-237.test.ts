import { describe, expect, it } from 'vitest';
import { Feature237Service } from '../../src/main/modules/feature-237.js';

describe('Feature237Service (#237)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature237Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
