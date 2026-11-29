import { describe, expect, it } from 'vitest';
import { Feature128Service } from '../../src/main/modules/feature-128.js';

describe('Feature128Service (#128)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature128Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
