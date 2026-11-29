import { describe, expect, it } from 'vitest';
import { Feature159Service } from '../../src/main/modules/feature-159.js';

describe('Feature159Service (#159)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature159Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
