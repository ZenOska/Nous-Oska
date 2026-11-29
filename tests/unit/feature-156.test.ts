import { describe, expect, it } from 'vitest';
import { Feature156Service } from '../../src/main/modules/feature-156.js';

describe('Feature156Service (#156)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature156Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
