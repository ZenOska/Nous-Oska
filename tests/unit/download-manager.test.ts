import { describe, expect, it } from 'vitest';
import { DownloadManager } from '../../src/main/downloads/manager.js';

describe('DownloadManager (#50)', () => {
  it('tracks download progress, pause/resume, completion, and cancellation', () => {
    const dm = new DownloadManager();
    const d1 = dm.startDownload('https://nous.dev/app.exe', 'nous-setup.exe', 1000);
    const d2 = dm.startDownload('https://nous.dev/notes.pdf', 'notes.pdf', 500);

    expect(dm.getActiveCount()).toBe(2);
    dm.updateProgress(d1.id, 500);
    expect(dm.getProgressPercent(d1.id)).toBe(50);

    expect(dm.pause(d1.id)).toBe(true);
    expect(dm.resume(d1.id)).toBe(true);
    expect(dm.complete(d1.id)).toBe(true);
    expect(dm.getProgressPercent(d1.id)).toBe(100);

    expect(dm.cancel(d2.id)).toBe(true);
    expect(dm.complete(d2.id)).toBe(false);
    expect(dm.getActiveCount()).toBe(0);
  });
});
