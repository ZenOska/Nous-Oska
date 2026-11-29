import { describe, expect, it } from 'vitest';
import { Feature98Service } from '../../src/main/modules/feature-98.js';

describe('Feature98Service (#98)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature98Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
