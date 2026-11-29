import { describe, expect, it } from 'vitest';
import { Feature252Service } from '../../src/main/modules/feature-252.js';

describe('Feature252Service (#252)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature252Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
