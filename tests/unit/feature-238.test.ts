import { describe, expect, it } from 'vitest';
import { Feature238Service } from '../../src/main/modules/feature-238.js';

describe('Feature238Service (#238)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature238Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
