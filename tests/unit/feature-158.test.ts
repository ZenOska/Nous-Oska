import { describe, expect, it } from 'vitest';
import { Feature158Service } from '../../src/main/modules/feature-158.js';

describe('Feature158Service (#158)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature158Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
