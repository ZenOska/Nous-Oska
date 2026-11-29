import { describe, expect, it } from 'vitest';
import { PermissionsStore } from '../../src/main/privacy/permissions.js';

describe('PermissionsStore (#62)', () => {
  it('defaults to ask, isolates by origin, and resets cleanly', () => {
    const store = new PermissionsStore();
    expect(store.getPermission('https://meet.nous.dev/room', 'camera')).toBe('ask');
    expect(store.getPermission('about:blank', 'camera')).toBe('block');

    store.setPermission('https://meet.nous.dev/room', 'camera', 'allow');
    store.setPermission('https://meet.nous.dev/room', 'notifications', 'block');

    expect(store.getPermission('https://meet.nous.dev/other', 'camera')).toBe('allow');
    expect(store.getPermission('https://other.test', 'camera')).toBe('ask');
    expect(store.listForOrigin('https://meet.nous.dev')).toEqual({
      camera: 'allow',
      notifications: 'block',
    });

    expect(store.resetOrigin('https://meet.nous.dev')).toBe(true);
    expect(store.getPermission('https://meet.nous.dev', 'camera')).toBe('ask');
  });
});
