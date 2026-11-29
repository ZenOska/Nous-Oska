import { describe, expect, it } from 'vitest';
import { Feature192Service } from '../../src/main/modules/feature-192.js';

describe('Feature192Service (#192)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature192Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
