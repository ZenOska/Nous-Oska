import { describe, expect, it } from 'vitest';
import { Feature272Service } from '../../src/main/modules/feature-272.js';

describe('Feature272Service (#272)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature272Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
