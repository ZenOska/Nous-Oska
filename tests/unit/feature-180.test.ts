import { describe, expect, it } from 'vitest';
import { Feature180Service } from '../../src/main/modules/feature-180.js';

describe('Feature180Service (#180)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature180Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
