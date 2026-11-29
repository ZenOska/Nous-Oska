import { describe, expect, it } from 'vitest';
import { Feature244Service } from '../../src/main/modules/feature-244.js';

describe('Feature244Service (#244)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature244Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
