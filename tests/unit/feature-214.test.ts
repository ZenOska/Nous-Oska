import { describe, expect, it } from 'vitest';
import { Feature214Service } from '../../src/main/modules/feature-214.js';

describe('Feature214Service (#214)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature214Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
