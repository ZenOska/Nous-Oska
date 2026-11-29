export interface DownloadPopoverItem {
  id: string;
  filename: string;
  state: 'progressing' | 'paused' | 'completed' | 'cancelled' | 'interrupted';
  receivedBytes: number;
  totalBytes: number;
}

export interface DownloadPopoverViewModel {
  activeCount: number;
  overallProgressPercent: number;
  items: Array<DownloadPopoverItem & { progressPercent: number; canOpenFile: boolean }>;
}

/**
 * Computes compact Download Popover and nous://downloads manager view-model state.
 */
export class DownloadPopoverController {
  public computeViewModel(items: DownloadPopoverItem[]): DownloadPopoverViewModel {
    let activeCount = 0;
    let totalActiveBytes = 0;
    let receivedActiveBytes = 0;

    const mapped = items.map((item) => {
      const progressPercent =
        item.totalBytes > 0
          ? Math.min(100, Math.round((item.receivedBytes / item.totalBytes) * 100))
          : 0;

      if (item.state === 'progressing' || item.state === 'paused') {
        activeCount++;
        totalActiveBytes += item.totalBytes;
        receivedActiveBytes += item.receivedBytes;
      }

      return {
        ...item,
        progressPercent,
        canOpenFile: item.state === 'completed',
      };
    });

    const overallProgressPercent =
      totalActiveBytes > 0
        ? Math.min(100, Math.round((receivedActiveBytes / totalActiveBytes) * 100))
        : 0;

    return {
      activeCount,
      overallProgressPercent,
      items: mapped,
    };
  }
}
