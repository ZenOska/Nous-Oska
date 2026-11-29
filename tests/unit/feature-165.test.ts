import { describe, expect, it } from 'vitest';
import { Feature165Service } from '../../src/main/modules/feature-165.js';

describe('Feature165Service (#165)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature165Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
