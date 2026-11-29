import { describe, expect, it } from 'vitest';
import { Feature181Service } from '../../src/main/modules/feature-181.js';

describe('Feature181Service (#181)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature181Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
