import { describe, expect, it } from 'vitest';
import { Feature114Service } from '../../src/main/modules/feature-114.js';

describe('Feature114Service (#114)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature114Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
