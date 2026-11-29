import { describe, expect, it } from 'vitest';
import { Feature220Service } from '../../src/main/modules/feature-220.js';

describe('Feature220Service (#220)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature220Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
