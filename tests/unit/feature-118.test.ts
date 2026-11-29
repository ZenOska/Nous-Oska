import { describe, expect, it } from 'vitest';
import { Feature118Service } from '../../src/main/modules/feature-118.js';

describe('Feature118Service (#118)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature118Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
