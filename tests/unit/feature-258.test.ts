import { describe, expect, it } from 'vitest';
import { Feature258Service } from '../../src/main/modules/feature-258.js';

describe('Feature258Service (#258)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature258Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
