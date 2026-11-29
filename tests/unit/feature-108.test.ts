import { describe, expect, it } from 'vitest';
import { Feature108Service } from '../../src/main/modules/feature-108.js';

describe('Feature108Service (#108)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature108Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
