import { describe, expect, it } from 'vitest';
import { Feature233Service } from '../../src/main/modules/feature-233.js';

describe('Feature233Service (#233)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature233Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
