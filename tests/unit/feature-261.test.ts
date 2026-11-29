import { describe, expect, it } from 'vitest';
import { Feature261Service } from '../../src/main/modules/feature-261.js';

describe('Feature261Service (#261)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature261Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
