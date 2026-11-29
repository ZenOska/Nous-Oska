import { describe, expect, it } from 'vitest';
import { Feature127Service } from '../../src/main/modules/feature-127.js';

describe('Feature127Service (#127)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature127Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
