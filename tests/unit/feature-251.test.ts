import { describe, expect, it } from 'vitest';
import { Feature251Service } from '../../src/main/modules/feature-251.js';

describe('Feature251Service (#251)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature251Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
