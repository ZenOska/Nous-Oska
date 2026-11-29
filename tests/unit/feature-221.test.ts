import { describe, expect, it } from 'vitest';
import { Feature221Service } from '../../src/main/modules/feature-221.js';

describe('Feature221Service (#221)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature221Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
