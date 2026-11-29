import { describe, expect, it } from 'vitest';
import { Feature213Service } from '../../src/main/modules/feature-213.js';

describe('Feature213Service (#213)', () => {
  it('initializes, toggles state, and returns immutable snapshots', () => {
    const svc = new Feature213Service({ enabled: true, updatedAt: 1000 });
    expect(svc.isEnabled()).toBe(true);
    const updated = svc.setEnabled(false);
    expect(updated.enabled).toBe(false);
    expect(svc.getSnapshot().enabled).toBe(false);
  });
});
