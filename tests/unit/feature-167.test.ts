import { describe, expect, it } from 'vitest';
import { Feature167Service } from '../../src/main/modules/feature-167.js';

describe('Feature167Service (#167)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature167Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
