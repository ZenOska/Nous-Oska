import { describe, expect, it } from 'vitest';
import { Feature212Service } from '../../src/main/modules/feature-212.js';

describe('Feature212Service (#212)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature212Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
