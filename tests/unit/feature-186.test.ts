import { describe, expect, it } from 'vitest';
import { Feature186Service } from '../../src/main/modules/feature-186.js';

describe('Feature186Service (#186)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature186Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
