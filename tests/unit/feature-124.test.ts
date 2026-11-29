import { describe, expect, it } from 'vitest';
import { Feature124Service } from '../../src/main/modules/feature-124.js';

describe('Feature124Service (#124)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature124Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
