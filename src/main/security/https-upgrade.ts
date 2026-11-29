const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '::1', '[::1]']);

/**
 * Upgrades non-local HTTP URLs to HTTPS when HTTPS-Only mode is enabled,
 * respecting explicit per-host bypasses.
 */
export class HttpsUpgradePolicy {
  private readonly bypassedHosts: Set<string> = new Set();

  constructor(private enabled = true) {}

  public setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public allowHttpForHost(hostname: string): void {
    this.bypassedHosts.add(hostname.toLowerCase());
  }

  public revokeHttpBypass(hostname: string): boolean {
    return this.bypassedHosts.delete(hostname.toLowerCase());
  }

  public resolveUrl(rawUrl: string): { url: string; upgraded: boolean } {
    if (!this.enabled) {
      return { url: rawUrl, upgraded: false };
    }

    try {
      const parsed = new URL(rawUrl);
      if (parsed.protocol !== 'http:') {
        return { url: rawUrl, upgraded: false };
      }

      const host = parsed.hostname.toLowerCase();
      if (LOCAL_HOSTS.has(host) || this.bypassedHosts.has(host)) {
        return { url: rawUrl, upgraded: false };
      }

      parsed.protocol = 'https:';
      return { url: parsed.toString(), upgraded: true };
    } catch {
      return { url: rawUrl, upgraded: false };
    }
  }
}
