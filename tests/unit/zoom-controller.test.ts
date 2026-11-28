import { describe, expect, it } from 'vitest';
import {
  MAX_ZOOM_FACTOR,
  MIN_ZOOM_FACTOR,
  ZoomController,
} from '../../src/main/navigation/zoom.js';

describe('ZoomController (#57)', () => {
  it('persists zoom per origin, steps in/out, clamps bounds, and resets cleanly', () => {
    const zc = new ZoomController();
    expect(zc.getZoom('https://docs.nous.dev/a')).toBe(1.0);

    expect(zc.zoomIn('https://docs.nous.dev/a')).toBe(1.1);
    expect(zc.getZoom('https://docs.nous.dev/b')).toBe(1.1);
    expect(zc.getZoom('https://other.test')).toBe(1.0);

    expect(zc.setZoom('https://docs.nous.dev/a', 99)).toBe(MAX_ZOOM_FACTOR);
    expect(zc.setZoom('https://docs.nous.dev/a', 0.01)).toBe(MIN_ZOOM_FACTOR);
    expect(zc.resetZoom('https://docs.nous.dev/a')).toBe(1.0);
  });
});
