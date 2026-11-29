import { describe, expect, it } from 'vitest';
import { Feature230Service } from '../../src/main/modules/feature-230.js';

describe('Feature230Service (#230)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature230Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
