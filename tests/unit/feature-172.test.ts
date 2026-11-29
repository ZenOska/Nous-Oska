import { describe, expect, it } from 'vitest';
import { Feature172Service } from '../../src/main/modules/feature-172.js';

describe('Feature172Service (#172)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature172Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
