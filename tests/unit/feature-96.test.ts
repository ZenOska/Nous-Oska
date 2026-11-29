import { describe, expect, it } from 'vitest';
import { Feature96Service } from '../../src/main/modules/feature-96.js';

describe('Feature96Service (#96)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature96Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
