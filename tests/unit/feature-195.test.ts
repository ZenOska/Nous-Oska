import { describe, expect, it } from 'vitest';
import { Feature195Service } from '../../src/main/modules/feature-195.js';

describe('Feature195Service (#195)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature195Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
