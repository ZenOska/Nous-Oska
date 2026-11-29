import { describe, expect, it } from 'vitest';
import { Feature90Service } from '../../src/main/modules/feature-90.js';

describe('Feature90Service (#90)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature90Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
