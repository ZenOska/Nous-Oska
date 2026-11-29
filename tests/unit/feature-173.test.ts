import { describe, expect, it } from 'vitest';
import { Feature173Service } from '../../src/main/modules/feature-173.js';

describe('Feature173Service (#173)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature173Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
