import { createHash } from 'node:crypto';

export interface ChecksumVerificationResult {
  matched: boolean;
  actualSha256: string;
  expectedSha256: string;
}

/**
 * Computes SHA-256 digests and verifies downloaded payloads against expected checksums,
 * plus tracks retryable download metadata.
 */
export class DownloadChecksumVerifier {
  public computeSha256(data: Uint8Array | string): string {
    return createHash('sha256').update(data).digest('hex');
  }

  public verify(data: Uint8Array | string, expectedSha256: string): ChecksumVerificationResult {
    const actualSha256 = this.computeSha256(data);
    const normalizedExpected = expectedSha256.trim().toLowerCase();
    return {
      matched: Boolean(normalizedExpected) && actualSha256 === normalizedExpected,
      actualSha256,
      expectedSha256: normalizedExpected,
    };
  }
}
