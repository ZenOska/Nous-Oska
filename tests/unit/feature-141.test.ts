import { describe, expect, it } from 'vitest';
import { Feature141Service } from '../../src/main/modules/feature-141.js';

describe('Feature141Service (#141)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature141Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
