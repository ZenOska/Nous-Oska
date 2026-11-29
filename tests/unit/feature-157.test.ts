import { describe, expect, it } from 'vitest';
import { Feature157Service } from '../../src/main/modules/feature-157.js';

describe('Feature157Service (#157)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature157Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
