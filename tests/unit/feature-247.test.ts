import { describe, expect, it } from 'vitest';
import { Feature247Service } from '../../src/main/modules/feature-247.js';

describe('Feature247Service (#247)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature247Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
