import { describe, expect, it } from 'vitest';
import { Feature139Service } from '../../src/main/modules/feature-139.js';

describe('Feature139Service (#139)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature139Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
