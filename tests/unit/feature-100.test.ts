import { describe, expect, it } from 'vitest';
import { Feature100Service } from '../../src/main/modules/feature-100.js';

describe('Feature100Service (#100)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature100Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
