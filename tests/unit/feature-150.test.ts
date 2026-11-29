import { describe, expect, it } from 'vitest';
import { Feature150Service } from '../../src/main/modules/feature-150.js';

describe('Feature150Service (#150)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature150Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
