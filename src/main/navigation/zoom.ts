export const MIN_ZOOM_FACTOR = 0.25;
export const MAX_ZOOM_FACTOR = 5.0;
export const DEFAULT_ZOOM_FACTOR = 1.0;
export const ZOOM_STEP = 0.1;

/**
 * Manages per-origin zoom factors with Chromium-compatible bounds clamping.
 */
export class ZoomController {
  private readonly originZoom: Map<string, number> = new Map();

  public clamp(factor: number): number {
    if (!Number.isFinite(factor)) return DEFAULT_ZOOM_FACTOR;
    const clamped = Math.max(MIN_ZOOM_FACTOR, Math.min(MAX_ZOOM_FACTOR, factor));
    return Math.round(clamped * 100) / 100;
  }

  public getZoom(pageUrl: string): number {
    const origin = this.extractOrigin(pageUrl);
    if (!origin) return DEFAULT_ZOOM_FACTOR;
    return this.originZoom.get(origin) ?? DEFAULT_ZOOM_FACTOR;
  }

  public setZoom(pageUrl: string, factor: number): number {
    const origin = this.extractOrigin(pageUrl);
    const clamped = this.clamp(factor);
    if (origin) {
      if (clamped === DEFAULT_ZOOM_FACTOR) {
        this.originZoom.delete(origin);
      } else {
        this.originZoom.set(origin, clamped);
      }
    }
    return clamped;
  }

  public zoomIn(pageUrl: string): number {
    return this.setZoom(pageUrl, this.getZoom(pageUrl) + ZOOM_STEP);
  }

  public zoomOut(pageUrl: string): number {
    return this.setZoom(pageUrl, this.getZoom(pageUrl) - ZOOM_STEP);
  }

  public resetZoom(pageUrl: string): number {
    return this.setZoom(pageUrl, DEFAULT_ZOOM_FACTOR);
  }

  private extractOrigin(pageUrl: string): string | null {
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
