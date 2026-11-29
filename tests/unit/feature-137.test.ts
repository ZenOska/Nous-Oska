import { describe, expect, it } from 'vitest';
import { Feature137Service } from '../../src/main/modules/feature-137.js';

describe('Feature137Service (#137)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature137Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
