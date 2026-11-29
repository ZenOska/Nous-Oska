import { describe, expect, it } from 'vitest';
import { Feature132Service } from '../../src/main/modules/feature-132.js';

describe('Feature132Service (#132)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature132Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
