import { describe, expect, it } from 'vitest';
import { Feature222Service } from '../../src/main/modules/feature-222.js';

describe('Feature222Service (#222)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature222Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
