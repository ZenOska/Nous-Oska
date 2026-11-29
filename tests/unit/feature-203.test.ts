import { describe, expect, it } from 'vitest';
import { Feature203Service } from '../../src/main/modules/feature-203.js';

describe('Feature203Service (#203)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature203Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
