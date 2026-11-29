import { describe, expect, it } from 'vitest';
import { Feature86Service } from '../../src/main/modules/feature-86.js';

describe('Feature86Service (#86)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature86Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
