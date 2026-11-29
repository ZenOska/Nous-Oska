import { describe, expect, it } from 'vitest';
import { CrashRecoveryService } from '../../src/main/sessions/recovery.js';

describe('CrashRecoveryService (#80)', () => {
  it('prompts only on unclean shutdown with non-blank tabs and filters selected URLs', () => {
    const svc = new CrashRecoveryService();

    expect(svc.buildPrompt(false, [{ id: '1', url: 'https://nous.dev', title: 'Nous' }])).toEqual({
      shouldPrompt: false,
      tabs: [],
    });

    const prompt = svc.buildPrompt(true, [
      { id: '1', url: 'about:blank', title: 'New Tab' },
      { id: '2', url: 'https://nous.dev', title: 'Nous' },
      { id: '3', url: 'https://docs.nous.dev', title: 'Docs' },
    ]);

    expect(prompt.shouldPrompt).toBe(true);
    expect(prompt.tabs).toHaveLength(2);
    prompt.tabs[1].selected = false;
    expect(svc.getSelectedUrls(prompt.tabs)).toEqual(['https://nous.dev']);
  });
});
