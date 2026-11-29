import { describe, expect, it } from 'vitest';
import { DownloadPopoverController } from '../../src/renderer/downloads/popover.js';

describe('DownloadPopoverController (#79)', () => {
  it('computes active count, overall progress ring percent, and open-file eligibility', () => {
    const ctrl = new DownloadPopoverController();
    const vm = ctrl.computeViewModel([
      { id: '1', filename: 'a.zip', state: 'progressing', receivedBytes: 250, totalBytes: 1000 },
      { id: '2', filename: 'b.pdf', state: 'completed', receivedBytes: 500, totalBytes: 500 },
    ]);

    expect(vm.activeCount).toBe(1);
    expect(vm.overallProgressPercent).toBe(25);
    expect(vm.items[0].canOpenFile).toBe(false);
    expect(vm.items[1].canOpenFile).toBe(true);
    expect(vm.items[1].progressPercent).toBe(100);
  });
});
