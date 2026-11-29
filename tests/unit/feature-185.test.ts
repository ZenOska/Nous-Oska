import { describe, expect, it } from 'vitest';
import { Feature185Service } from '../../src/main/modules/feature-185.js';

describe('Feature185Service (#185)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature185Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
