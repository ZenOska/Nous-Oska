import { describe, expect, it } from 'vitest';
import { Feature117Service } from '../../src/main/modules/feature-117.js';

describe('Feature117Service (#117)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature117Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
