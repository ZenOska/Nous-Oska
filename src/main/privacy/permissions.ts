export type SitePermissionType =
  | 'camera'
  | 'microphone'
  | 'geolocation'
  | 'notifications'
  | 'clipboard'
  | 'midi';

export type PermissionDecision = 'allow' | 'block' | 'ask';

/**
 * Manages per-origin browser permission decisions with safe 'ask' defaults.
 */
export class PermissionsStore {
  private readonly store: Map<string, Map<SitePermissionType, PermissionDecision>> = new Map();

  public getPermission(pageUrl: string, permission: SitePermissionType): PermissionDecision {
    const origin = this.normalizeOrigin(pageUrl);
    if (!origin) return 'block';
    return this.store.get(origin)?.get(permission) ?? 'ask';
  }

  public setPermission(
    pageUrl: string,
    permission: SitePermissionType,
    decision: PermissionDecision,
  ): boolean {
    const origin = this.normalizeOrigin(pageUrl);
    if (!origin) return false;

    let originMap = this.store.get(origin);
    if (!originMap) {
      originMap = new Map();
      this.store.set(origin, originMap);
    }

    if (decision === 'ask') {
      originMap.delete(permission);
      if (originMap.size === 0) {
        this.store.delete(origin);
      }
    } else {
      originMap.set(permission, decision);
    }
    return true;
  }

  public resetOrigin(pageUrl: string): boolean {
    const origin = this.normalizeOrigin(pageUrl);
    if (!origin) return false;
    return this.store.delete(origin);
  }

  public listForOrigin(pageUrl: string): Partial<Record<SitePermissionType, PermissionDecision>> {
    const origin = this.normalizeOrigin(pageUrl);
    if (!origin) return {};
    const originMap = this.store.get(origin);
    if (!originMap) return {};

    const result: Partial<Record<SitePermissionType, PermissionDecision>> = {};
    for (const [k, v] of originMap.entries()) {
      result[k] = v;
    }
    return result;
  }

  private normalizeOrigin(pageUrl: string): string | null {
    try {
      const parsed = new URL(pageUrl);
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
        return null;
      }
      return parsed.origin;
    } catch {
      return null;
    }
  }
}
