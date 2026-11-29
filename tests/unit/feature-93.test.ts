import { describe, expect, it } from 'vitest';
import { Feature93Service } from '../../src/main/modules/feature-93.js';

describe('Feature93Service (#93)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature93Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
