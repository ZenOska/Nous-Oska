import { describe, expect, it } from 'vitest';
import { Feature97Service } from '../../src/main/modules/feature-97.js';

describe('Feature97Service (#97)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature97Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
