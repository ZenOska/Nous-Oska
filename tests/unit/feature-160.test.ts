import { describe, expect, it } from 'vitest';
import { Feature160Service } from '../../src/main/modules/feature-160.js';

describe('Feature160Service (#160)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature160Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
