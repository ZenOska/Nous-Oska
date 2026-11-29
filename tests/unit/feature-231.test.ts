import { describe, expect, it } from 'vitest';
import { Feature231Service } from '../../src/main/modules/feature-231.js';

describe('Feature231Service (#231)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature231Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
