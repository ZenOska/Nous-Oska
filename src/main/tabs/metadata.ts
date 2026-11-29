export const DEFAULT_MAX_TITLE_LENGTH = 120;
export const DEFAULT_EMPTY_TAB_TITLE = 'New Tab';

/**
 * Sanitizes and normalizes page titles with safe URL/hostname fallbacks.
 */
export class TabMetadataResolver {
  constructor(private readonly maxLength: number = DEFAULT_MAX_TITLE_LENGTH) {}

  public sanitizeTitle(rawTitle: string | undefined | null): string {
    if (typeof rawTitle !== 'string') {
      return '';
    }

    // Strip ASCII control characters (0x00-0x1F, 0x7F) and collapse whitespace
    const cleaned = rawTitle
      .replace(/[\u0000-\u001f\u007f]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    if (!cleaned) {
      return '';
    }

    if (cleaned.length <= this.maxLength) {
      return cleaned;
    }

    return `${cleaned.slice(0, Math.max(1, this.maxLength - 1)).trimEnd()}…`;
  }

  public resolveTitle(rawTitle: string | undefined | null, url?: string): string {
    const sanitized = this.sanitizeTitle(rawTitle);
    if (sanitized) {
      return sanitized;
    }

    if (!url || url === 'about:blank') {
      return DEFAULT_EMPTY_TAB_TITLE;
    }

    try {
      const parsed = new URL(url);
      return parsed.hostname || DEFAULT_EMPTY_TAB_TITLE;
    } catch {
      return DEFAULT_EMPTY_TAB_TITLE;
    }
  }
}
