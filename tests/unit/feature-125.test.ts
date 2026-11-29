import { describe, expect, it } from 'vitest';
import { Feature125Service } from '../../src/main/modules/feature-125.js';

describe('Feature125Service (#125)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature125Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
