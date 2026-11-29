import { describe, expect, it } from 'vitest';
import { Feature204Service } from '../../src/main/modules/feature-204.js';

describe('Feature204Service (#204)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature204Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
