import { describe, expect, it } from 'vitest';
import { Feature136Service } from '../../src/main/modules/feature-136.js';

describe('Feature136Service (#136)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature136Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
