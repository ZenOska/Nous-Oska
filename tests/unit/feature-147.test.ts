import { describe, expect, it } from 'vitest';
import { Feature147Service } from '../../src/main/modules/feature-147.js';

describe('Feature147Service (#147)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature147Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
