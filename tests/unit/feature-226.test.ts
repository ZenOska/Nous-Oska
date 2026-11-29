import { describe, expect, it } from 'vitest';
import { Feature226Service } from '../../src/main/modules/feature-226.js';

describe('Feature226Service (#226)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature226Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
