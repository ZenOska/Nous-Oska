const ALLOWED_PROTOCOLS = new Set(['http:', 'https:']);

export class ProtocolHandlerService {
  public extractUrlFromArgv(argv: string[]): string | null {
    for (const arg of argv) {
      if (typeof arg !== 'string') continue;
      const trimmed = arg.trim();
      try {
        const parsed = new URL(trimmed);
        if (ALLOWED_PROTOCOLS.has(parsed.protocol)) {
          return parsed.toString();
        }
      } catch {
        // ignore non-URL CLI flags
      }
    }
    return null;
  }
}
