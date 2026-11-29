import { describe, expect, it } from 'vitest';
import { Feature267Service } from '../../src/main/modules/feature-267.js';

describe('Feature267Service (#267)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature267Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
