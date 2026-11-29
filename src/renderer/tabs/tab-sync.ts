export type SecurityBadgeLevel = 'secure' | 'insecure' | 'internal';

export interface ActiveTabChromeSnapshot {
  tabId: string;
  url: string;
  displayUrl: string;
  securityLevel: SecurityBadgeLevel;
  canGoBack: boolean;
  canGoForward: boolean;
  isLoading: boolean;
}

export interface TabSwitchUiTargets {
  setAddressBarUrl: (url: string) => void;
  setSecurityLevel: (level: SecurityBadgeLevel) => void;
  setNavigationCapabilities: (caps: { canGoBack: boolean; canGoForward: boolean }) => void;
  setLoading: (isLoading: boolean) => void;
}

/**
 * Synchronizes address bar URL, security indicator, and navigation button states
 * immediately upon active-tab switches.
 */
export class TabChromeSync {
  public resolveSecurityLevel(url: string): SecurityBadgeLevel {
    try {
      const parsed = new URL(url);
      if (parsed.protocol === 'https:') return 'secure';
      if (parsed.protocol === 'http:') return 'insecure';
      return 'internal';
    } catch {
      return 'internal';
    }
  }

  public sync(
    tab: {
      id: string;
      url: string;
      canGoBack: boolean;
      canGoForward: boolean;
      isLoading: boolean;
    },
    targets: TabSwitchUiTargets,
  ): ActiveTabChromeSnapshot {
    const displayUrl = tab.url === 'about:blank' ? '' : tab.url;
    const securityLevel = this.resolveSecurityLevel(tab.url);

    targets.setAddressBarUrl(displayUrl);
    targets.setSecurityLevel(securityLevel);
    targets.setNavigationCapabilities({
      canGoBack: tab.canGoBack,
      canGoForward: tab.canGoForward,
    });
    targets.setLoading(tab.isLoading);

    return {
      tabId: tab.id,
      url: tab.url,
      displayUrl,
      securityLevel,
      canGoBack: tab.canGoBack,
      canGoForward: tab.canGoForward,
      isLoading: tab.isLoading,
    };
  }
}
