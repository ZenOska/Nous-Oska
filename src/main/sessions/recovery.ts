export interface RecoverableTabItem {
  id: string;
  url: string;
  title: string;
  selected: boolean;
}

export interface CrashRecoveryPromptState {
  shouldPrompt: boolean;
  tabs: RecoverableTabItem[];
}

/**
 * Evaluates unclean-shutdown recovery state and builds the selective
 * 'Restore Previous Session' prompt model.
 */
export class CrashRecoveryService {
  public buildPrompt(
    wasUncleanShutdown: boolean,
    previousTabs: Array<{ id: string; url: string; title: string }>,
  ): CrashRecoveryPromptState {
    const validTabs = previousTabs.filter((t) => Boolean(t.url && t.url !== 'about:blank'));
    if (!wasUncleanShutdown || validTabs.length === 0) {
      return { shouldPrompt: false, tabs: [] };
    }

    return {
      shouldPrompt: true,
      tabs: validTabs.map((t) => ({ ...t, selected: true })),
    };
  }

  public getSelectedUrls(tabs: RecoverableTabItem[]): string[] {
    return tabs.filter((t) => t.selected).map((t) => t.url);
  }
}
