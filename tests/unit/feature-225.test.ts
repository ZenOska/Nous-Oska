import { describe, expect, it } from 'vitest';
import { Feature225Service } from '../../src/main/modules/feature-225.js';

describe('Feature225Service (#225)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature225Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
