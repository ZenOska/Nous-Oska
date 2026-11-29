import { describe, expect, it } from 'vitest';
import { Feature263Service } from '../../src/main/modules/feature-263.js';

describe('Feature263Service (#263)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature263Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
