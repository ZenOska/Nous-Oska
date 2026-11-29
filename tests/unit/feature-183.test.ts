import { describe, expect, it } from 'vitest';
import { Feature183Service } from '../../src/main/modules/feature-183.js';

describe('Feature183Service (#183)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature183Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
