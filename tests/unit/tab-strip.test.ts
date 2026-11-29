import { describe, expect, it } from 'vitest';
import { TabStripController } from '../../src/renderer/tabs/tab-strip.js';

describe('TabStripController (#40)', () => {
  it('computes active state and overflow scroll indicators accurately', () => {
    const ctrl = new TabStripController();
    const tabs = [
      { id: 't1', title: 'One', pinned: true },
      { id: 't2', title: 'Two' },
      { id: 't3', title: 'Three', isLoading: true },
    ];

    const noOverflow = ctrl.computeViewModel(tabs, 't2', {
      containerWidth: 800,
      contentWidth: 500,
      scrollLeft: 0,
    });
    expect(noOverflow.hasOverflow).toBe(false);
    expect(noOverflow.canScrollLeft).toBe(false);
    expect(noOverflow.canScrollRight).toBe(false);
    expect(noOverflow.items.find((i) => i.id === 't2')?.active).toBe(true);

    const midOverflow = ctrl.computeViewModel(tabs, 't3', {
      containerWidth: 400,
      contentWidth: 900,
      scrollLeft: 120,
    });
    expect(midOverflow.hasOverflow).toBe(true);
    expect(midOverflow.canScrollLeft).toBe(true);
    expect(midOverflow.canScrollRight).toBe(true);

    const endOverflow = ctrl.computeViewModel(tabs, 't3', {
      containerWidth: 400,
      contentWidth: 900,
      scrollLeft: 500,
    });
    expect(endOverflow.canScrollRight).toBe(false);
  });
});
