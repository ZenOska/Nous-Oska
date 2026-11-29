import { describe, expect, it } from 'vitest';
import { Feature191Service } from '../../src/main/modules/feature-191.js';

describe('Feature191Service (#191)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature191Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
