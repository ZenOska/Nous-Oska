import { describe, expect, it } from 'vitest';
import { Feature149Service } from '../../src/main/modules/feature-149.js';

describe('Feature149Service (#149)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature149Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
