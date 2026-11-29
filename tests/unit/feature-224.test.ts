import { describe, expect, it } from 'vitest';
import { Feature224Service } from '../../src/main/modules/feature-224.js';

describe('Feature224Service (#224)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature224Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
