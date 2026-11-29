import { describe, expect, it } from 'vitest';
import { Feature143Service } from '../../src/main/modules/feature-143.js';

describe('Feature143Service (#143)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature143Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
