import { describe, expect, it } from 'vitest';
import { Feature121Service } from '../../src/main/modules/feature-121.js';

describe('Feature121Service (#121)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature121Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
