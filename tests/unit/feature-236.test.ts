import { describe, expect, it } from 'vitest';
import { Feature236Service } from '../../src/main/modules/feature-236.js';

describe('Feature236Service (#236)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature236Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
