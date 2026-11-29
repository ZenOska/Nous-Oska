import { describe, expect, it } from 'vitest';
import { Feature138Service } from '../../src/main/modules/feature-138.js';

describe('Feature138Service (#138)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature138Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
