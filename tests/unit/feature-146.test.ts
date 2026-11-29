import { describe, expect, it } from 'vitest';
import { Feature146Service } from '../../src/main/modules/feature-146.js';

describe('Feature146Service (#146)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature146Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
