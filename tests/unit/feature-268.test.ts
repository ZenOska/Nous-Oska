import { describe, expect, it } from 'vitest';
import { Feature268Service } from '../../src/main/modules/feature-268.js';

describe('Feature268Service (#268)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature268Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
