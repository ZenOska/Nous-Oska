import { describe, expect, it } from 'vitest';
import { Feature234Service } from '../../src/main/modules/feature-234.js';

describe('Feature234Service (#234)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature234Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
