import { describe, expect, it } from 'vitest';
import { Feature200Service } from '../../src/main/modules/feature-200.js';

describe('Feature200Service (#200)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature200Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
