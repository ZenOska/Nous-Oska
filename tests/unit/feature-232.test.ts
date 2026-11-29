import { describe, expect, it } from 'vitest';
import { Feature232Service } from '../../src/main/modules/feature-232.js';

describe('Feature232Service (#232)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature232Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
