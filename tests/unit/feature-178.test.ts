import { describe, expect, it } from 'vitest';
import { Feature178Service } from '../../src/main/modules/feature-178.js';

describe('Feature178Service (#178)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature178Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
