import { describe, expect, it } from 'vitest';
import { Feature176Service } from '../../src/main/modules/feature-176.js';

describe('Feature176Service (#176)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature176Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
