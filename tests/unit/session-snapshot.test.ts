import { describe, expect, it } from 'vitest';
import { SessionSnapshotManager } from '../../src/main/sessions/snapshot.js';

describe('SessionSnapshotManager (#51)', () => {
  it('filters private tabs, serializes/deserializes snapshots, and tracks crash lock', () => {
    const mgr = new SessionSnapshotManager();
    mgr.markSessionStarted();
    expect(mgr.needsCrashRecovery()).toBe(true);

    const snap = mgr.createSnapshot([
      {
        id: 'win-1',
        activeTabIndex: 1,
        tabs: [
          { url: 'https://nous.dev', title: 'Nous', pinned: true },
          { url: 'https://secret.test', title: 'Private', pinned: false, isPrivate: true },
        ],
      },
    ]);

    expect(snap.windows).toHaveLength(1);
    expect(snap.windows[0].tabs).toHaveLength(1);
    expect(snap.windows[0].activeTabIndex).toBe(0);

    const raw = mgr.serialize(snap);
    expect(mgr.deserialize(raw)?.windows[0].tabs[0].url).toBe('https://nous.dev');
    expect(mgr.deserialize('invalid-json')).toBeNull();

    mgr.markCleanShutdown();
    expect(mgr.needsCrashRecovery()).toBe(false);
  });
});
