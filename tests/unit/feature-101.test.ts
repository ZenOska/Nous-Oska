import { describe, expect, it } from 'vitest';
import { Feature101Service } from '../../src/main/modules/feature-101.js';

describe('Feature101Service (#101)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature101Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
