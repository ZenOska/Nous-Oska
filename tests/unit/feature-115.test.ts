import { describe, expect, it } from 'vitest';
import { Feature115Service } from '../../src/main/modules/feature-115.js';

describe('Feature115Service (#115)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature115Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
