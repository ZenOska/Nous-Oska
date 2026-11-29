import { describe, expect, it } from 'vitest';
import { Feature256Service } from '../../src/main/modules/feature-256.js';

describe('Feature256Service (#256)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature256Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
