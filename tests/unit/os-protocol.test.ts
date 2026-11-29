import { describe, expect, it } from 'vitest';
import { ProtocolHandlerService } from '../../src/main/os/protocol.js';

describe('ProtocolHandlerService (#84)', () => {
  it('extracts valid http/https URLs from argv and ignores flags or unsafe schemes', () => {
    const svc = new ProtocolHandlerService();
    expect(svc.extractUrlFromArgv(['nous.exe', '--no-sandbox', 'https://nous.dev/docs'])).toBe(
      'https://nous.dev/docs',
    );
    expect(svc.extractUrlFromArgv(['nous.exe', 'javascript:alert(1)', 'file:///etc/passwd'])).toBeNull();
  });
});
