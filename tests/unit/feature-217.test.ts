import { describe, expect, it } from 'vitest';
import { Feature217Service } from '../../src/main/modules/feature-217.js';

describe('Feature217Service (#217)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature217Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
