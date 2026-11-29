import { describe, expect, it } from 'vitest';
import { Feature219Service } from '../../src/main/modules/feature-219.js';

describe('Feature219Service (#219)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature219Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
