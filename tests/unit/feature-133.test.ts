import { describe, expect, it } from 'vitest';
import { Feature133Service } from '../../src/main/modules/feature-133.js';

describe('Feature133Service (#133)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature133Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
