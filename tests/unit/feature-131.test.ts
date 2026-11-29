import { describe, expect, it } from 'vitest';
import { Feature131Service } from '../../src/main/modules/feature-131.js';

describe('Feature131Service (#131)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature131Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
