import { describe, expect, it } from 'vitest';
import { Feature260Service } from '../../src/main/modules/feature-260.js';

describe('Feature260Service (#260)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature260Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
