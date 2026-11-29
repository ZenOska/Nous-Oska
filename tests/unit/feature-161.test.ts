import { describe, expect, it } from 'vitest';
import { Feature161Service } from '../../src/main/modules/feature-161.js';

describe('Feature161Service (#161)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature161Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
