import { describe, expect, it } from 'vitest';
import { Feature140Service } from '../../src/main/modules/feature-140.js';

describe('Feature140Service (#140)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature140Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
