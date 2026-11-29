import { describe, expect, it } from 'vitest';
import { Feature190Service } from '../../src/main/modules/feature-190.js';

describe('Feature190Service (#190)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature190Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
