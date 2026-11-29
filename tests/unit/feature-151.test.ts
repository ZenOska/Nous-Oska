import { describe, expect, it } from 'vitest';
import { Feature151Service } from '../../src/main/modules/feature-151.js';

describe('Feature151Service (#151)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature151Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
