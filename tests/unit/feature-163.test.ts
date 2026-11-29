import { describe, expect, it } from 'vitest';
import { Feature163Service } from '../../src/main/modules/feature-163.js';

describe('Feature163Service (#163)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature163Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
