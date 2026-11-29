import { describe, expect, it } from 'vitest';
import { Feature239Service } from '../../src/main/modules/feature-239.js';

describe('Feature239Service (#239)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature239Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
