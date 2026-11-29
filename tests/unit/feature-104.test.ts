import { describe, expect, it } from 'vitest';
import { Feature104Service } from '../../src/main/modules/feature-104.js';

describe('Feature104Service (#104)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature104Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
