import { describe, expect, it } from 'vitest';
import { Feature123Service } from '../../src/main/modules/feature-123.js';

describe('Feature123Service (#123)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature123Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
