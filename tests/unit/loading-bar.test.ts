import { describe, expect, it } from 'vitest';
import { LoadingBarController } from '../../src/renderer/tabs/loading-bar.js';

describe('LoadingBarController (#72)', () => {
  it('computes visibility, clamped width percent, and ARIA progress values', () => {
    const ctrl = new LoadingBarController();

    expect(ctrl.computeViewModel(false, 0.5)).toEqual({
      visible: false,
      widthPercent: 0,
      ariaValueNow: 0,
    });

    expect(ctrl.computeViewModel(true, 0)).toEqual({
      visible: true,
      widthPercent: 5,
      ariaValueNow: 5,
    });

    expect(ctrl.computeViewModel(true, 0.64)).toEqual({
      visible: true,
      widthPercent: 64,
      ariaValueNow: 64,
    });

    expect(ctrl.computeViewModel(true, 2.5)).toEqual({
      visible: true,
      widthPercent: 100,
      ariaValueNow: 100,
    });
  });
});
