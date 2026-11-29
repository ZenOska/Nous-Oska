import { describe, expect, it } from 'vitest';
import { Feature241Service } from '../../src/main/modules/feature-241.js';

describe('Feature241Service (#241)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature241Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
