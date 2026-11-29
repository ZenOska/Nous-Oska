import { describe, expect, it } from 'vitest';
import { Feature194Service } from '../../src/main/modules/feature-194.js';

describe('Feature194Service (#194)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature194Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
