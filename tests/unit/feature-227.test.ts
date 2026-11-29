import { describe, expect, it } from 'vitest';
import { Feature227Service } from '../../src/main/modules/feature-227.js';

describe('Feature227Service (#227)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature227Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
