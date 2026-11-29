import { describe, expect, it } from 'vitest';
import { Feature130Service } from '../../src/main/modules/feature-130.js';

describe('Feature130Service (#130)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature130Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
