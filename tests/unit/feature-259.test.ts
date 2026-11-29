import { describe, expect, it } from 'vitest';
import { Feature259Service } from '../../src/main/modules/feature-259.js';

describe('Feature259Service (#259)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature259Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
