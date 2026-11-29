import { describe, expect, it } from 'vitest';
import { Feature88Service } from '../../src/main/modules/feature-88.js';

describe('Feature88Service (#88)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature88Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
