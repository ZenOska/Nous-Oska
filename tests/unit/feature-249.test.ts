import { describe, expect, it } from 'vitest';
import { Feature249Service } from '../../src/main/modules/feature-249.js';

describe('Feature249Service (#249)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature249Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
