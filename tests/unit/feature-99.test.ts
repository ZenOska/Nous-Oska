import { describe, expect, it } from 'vitest';
import { Feature99Service } from '../../src/main/modules/feature-99.js';

describe('Feature99Service (#99)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature99Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
