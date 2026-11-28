import { describe, expect, it, vi } from 'vitest';
import { PrivateSessionRegistry } from '../../src/main/privacy/private-session.js';

describe('PrivateSessionRegistry (#64)', () => {
  it('allocates non-persistent partitions and invokes wipe callback on dispose', () => {
    const reg = new PrivateSessionRegistry();
    const wipe1 = vi.fn();
    const wipe2 = vi.fn();

    const priv = reg.allocate('private', wipe1);
    const burner = reg.allocate('burner', wipe2);

    expect(priv.partition.startsWith('persist:')).toBe(false);
    expect(burner.partition.startsWith('persist:')).toBe(false);
    expect(priv.partition).not.toBe(burner.partition);
    expect(reg.getActiveCount()).toBe(2);

    expect(reg.dispose(burner.id)).toBe(true);
    expect(wipe2).toHaveBeenCalledTimes(1);
    expect(reg.getActiveCount()).toBe(1);

    expect(reg.disposeAll()).toBe(1);
    expect(wipe1).toHaveBeenCalledTimes(1);
    expect(reg.getActiveCount()).toBe(0);
  });
});
