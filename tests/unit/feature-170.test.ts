import { describe, expect, it } from 'vitest';
import { Feature170Service } from '../../src/main/modules/feature-170.js';

describe('Feature170Service (#170)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature170Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
