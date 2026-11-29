export interface TabStripItemInput {
  id: string;
  title: string;
  pinned?: boolean;
  isLoading?: boolean;
  muted?: boolean;
}

export interface TabStripViewModel {
  items: Array<TabStripItemInput & { active: boolean }>;
  canScrollLeft: boolean;
  canScrollRight: boolean;
  hasOverflow: boolean;
}

export interface TabStripViewportMetrics {
  containerWidth: number;
  contentWidth: number;
  scrollLeft: number;
}

/**
 * Computes responsive TabStrip view-model state and horizontal overflow flags.
 */
export class TabStripController {
  public computeViewModel(
    tabs: TabStripItemInput[],
    activeTabId: string | null,
    metrics: TabStripViewportMetrics,
  ): TabStripViewModel {
    const hasOverflow = metrics.contentWidth > metrics.containerWidth;
    const canScrollLeft = hasOverflow && metrics.scrollLeft > 0;
    const maxScroll = Math.max(0, metrics.contentWidth - metrics.containerWidth);
    const canScrollRight = hasOverflow && metrics.scrollLeft < maxScroll;

    return {
      items: tabs.map((tab) => ({
        ...tab,
        active: tab.id === activeTabId,
      })),
      canScrollLeft,
      canScrollRight,
      hasOverflow,
    };
  }
}
