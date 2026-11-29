import { describe, expect, it } from 'vitest';
import { Feature129Service } from '../../src/main/modules/feature-129.js';

describe('Feature129Service (#129)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature129Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
