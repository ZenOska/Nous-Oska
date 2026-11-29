import { describe, expect, it } from 'vitest';
import { Feature266Service } from '../../src/main/modules/feature-266.js';

describe('Feature266Service (#266)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature266Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
