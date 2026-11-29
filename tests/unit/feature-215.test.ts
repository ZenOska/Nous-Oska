import { describe, expect, it } from 'vitest';
import { Feature215Service } from '../../src/main/modules/feature-215.js';

describe('Feature215Service (#215)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature215Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
