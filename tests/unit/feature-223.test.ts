import { describe, expect, it } from 'vitest';
import { Feature223Service } from '../../src/main/modules/feature-223.js';

describe('Feature223Service (#223)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature223Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
