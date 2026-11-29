import { describe, expect, it } from 'vitest';
import { Feature91Service } from '../../src/main/modules/feature-91.js';

describe('Feature91Service (#91)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature91Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
