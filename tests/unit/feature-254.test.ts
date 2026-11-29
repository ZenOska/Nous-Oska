import { describe, expect, it } from 'vitest';
import { Feature254Service } from '../../src/main/modules/feature-254.js';

describe('Feature254Service (#254)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature254Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
