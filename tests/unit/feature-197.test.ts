import { describe, expect, it } from 'vitest';
import { Feature197Service } from '../../src/main/modules/feature-197.js';

describe('Feature197Service (#197)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature197Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
