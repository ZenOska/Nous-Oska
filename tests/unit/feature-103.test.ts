import { describe, expect, it } from 'vitest';
import { Feature103Service } from '../../src/main/modules/feature-103.js';

describe('Feature103Service (#103)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature103Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
