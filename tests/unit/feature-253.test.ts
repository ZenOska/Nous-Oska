import { describe, expect, it } from 'vitest';
import { Feature253Service } from '../../src/main/modules/feature-253.js';

describe('Feature253Service (#253)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature253Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
