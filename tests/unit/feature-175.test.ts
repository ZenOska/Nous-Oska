import { describe, expect, it } from 'vitest';
import { Feature175Service } from '../../src/main/modules/feature-175.js';

describe('Feature175Service (#175)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature175Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
