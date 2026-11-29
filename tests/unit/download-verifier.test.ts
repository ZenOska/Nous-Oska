import { describe, expect, it } from 'vitest';
import { DownloadChecksumVerifier } from '../../src/main/downloads/verifier.js';

describe('DownloadChecksumVerifier (#78)', () => {
  it('computes and verifies SHA-256 checksums case-insensitively', () => {
    const verifier = new DownloadChecksumVerifier();
    const expected = verifier.computeSha256('nous-binary-payload');

    const ok = verifier.verify('nous-binary-payload', expected.toUpperCase());
    expect(ok.matched).toBe(true);
    expect(ok.actualSha256).toBe(expected);

    const bad = verifier.verify('tampered-payload', expected);
    expect(bad.matched).toBe(false);
  });
});
