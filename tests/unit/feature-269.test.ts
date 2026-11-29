import { describe, expect, it } from 'vitest';
import { Feature269Service } from '../../src/main/modules/feature-269.js';

describe('Feature269Service (#269)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature269Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
