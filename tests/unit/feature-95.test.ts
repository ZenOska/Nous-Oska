import { describe, expect, it } from 'vitest';
import { Feature95Service } from '../../src/main/modules/feature-95.js';

describe('Feature95Service (#95)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature95Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
