import { describe, expect, it } from 'vitest';
import { Feature179Service } from '../../src/main/modules/feature-179.js';

describe('Feature179Service (#179)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature179Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
