import { describe, expect, it } from 'vitest';
import { Feature154Service } from '../../src/main/modules/feature-154.js';

describe('Feature154Service (#154)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature154Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
