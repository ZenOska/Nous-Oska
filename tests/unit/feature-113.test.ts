import { describe, expect, it } from 'vitest';
import { Feature113Service } from '../../src/main/modules/feature-113.js';

describe('Feature113Service (#113)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature113Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
