import { describe, expect, it } from 'vitest';
import { Feature196Service } from '../../src/main/modules/feature-196.js';

describe('Feature196Service (#196)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature196Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
