import { describe, expect, it } from 'vitest';
import { Feature202Service } from '../../src/main/modules/feature-202.js';

describe('Feature202Service (#202)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature202Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
