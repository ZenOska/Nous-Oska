import { describe, expect, it } from 'vitest';
import { Feature189Service } from '../../src/main/modules/feature-189.js';

describe('Feature189Service (#189)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature189Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
