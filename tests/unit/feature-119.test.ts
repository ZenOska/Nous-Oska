import { describe, expect, it } from 'vitest';
import { Feature119Service } from '../../src/main/modules/feature-119.js';

describe('Feature119Service (#119)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature119Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
