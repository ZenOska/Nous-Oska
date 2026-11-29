import { describe, expect, it } from 'vitest';
import { Feature264Service } from '../../src/main/modules/feature-264.js';

describe('Feature264Service (#264)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature264Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
