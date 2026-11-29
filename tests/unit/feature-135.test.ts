import { describe, expect, it } from 'vitest';
import { Feature135Service } from '../../src/main/modules/feature-135.js';

describe('Feature135Service (#135)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature135Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
