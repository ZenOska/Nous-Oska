import { describe, expect, it, vi } from 'vitest';
import {
  PREFERENCES_CHANGED_CHANNEL,
  PreferencesBroadcaster,
} from '../../src/main/preferences/sync.js';

describe('PreferencesBroadcaster (#81)', () => {
  it('broadcasts preference snapshots to live targets and prunes destroyed views', () => {
    const broadcaster = new PreferencesBroadcaster();
    const send1 = vi.fn();
    const send2 = vi.fn();

    broadcaster.registerTarget({ id: 'v1', isDestroyed: () => false, send: send1 });
    broadcaster.registerTarget({ id: 'v2', isDestroyed: () => true, send: send2 });

    const delivered = broadcaster.broadcast({ theme: 'oled', httpsOnly: true });
    expect(delivered).toBe(1);
    expect(send1).toHaveBeenCalledWith(PREFERENCES_CHANGED_CHANNEL, {
      theme: 'oled',
      httpsOnly: true,
    });
    expect(send2).not.toHaveBeenCalled();
    expect(broadcaster.getTargetCount()).toBe(1);
  });
});
