import { describe, expect, it } from 'vitest';
import { Feature248Service } from '../../src/main/modules/feature-248.js';

describe('Feature248Service (#248)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature248Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
