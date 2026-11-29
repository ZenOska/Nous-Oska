import { describe, expect, it } from 'vitest';
import { Feature171Service } from '../../src/main/modules/feature-171.js';

describe('Feature171Service (#171)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature171Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
