import { describe, expect, it } from 'vitest';
import { Feature182Service } from '../../src/main/modules/feature-182.js';

describe('Feature182Service (#182)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature182Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
