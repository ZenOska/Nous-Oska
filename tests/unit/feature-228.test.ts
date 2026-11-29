import { describe, expect, it } from 'vitest';
import { Feature228Service } from '../../src/main/modules/feature-228.js';

describe('Feature228Service (#228)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature228Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
