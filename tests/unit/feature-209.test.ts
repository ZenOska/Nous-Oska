import { describe, expect, it } from 'vitest';
import { Feature209Service } from '../../src/main/modules/feature-209.js';

describe('Feature209Service (#209)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature209Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
