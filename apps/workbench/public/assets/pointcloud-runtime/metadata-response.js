const maxMetadataBytes = 50 * 1024;

export async function readMetadata(response) {
  const encoding = response.headers.get('content-encoding');
  const length = response.headers.get('content-length');
  // Fetch exposes decoded bytes, while a proxy can compress or stream the response.
  const expected = length !== null && (!encoding || encoding === 'identity') ? Number(length) : null;
  if (expected !== null && (!Number.isSafeInteger(expected) || expected <= 0 || expected > maxMetadataBytes)) {
    await response.body?.cancel();
    throw new Error('display_response_budget');
  }
  if (!response.body) throw new Error('display_response_truncated');

  const reader = response.body.getReader();
  const bytes = new Uint8Array(expected ?? maxMetadataBytes);
  let size = 0;
  try {
    while (true) {
      const {value, done} = await reader.read();
      if (done) break;
      const end = size + value.byteLength;
      if (end > bytes.byteLength) {
        await reader.cancel();
        throw new Error('display_response_budget');
      }
      bytes.set(value, size);
      size = end;
    }
  } finally {
    reader.releaseLock();
  }
  if (!size || (expected !== null && size !== expected)) throw new Error('display_response_truncated');
  return size === bytes.byteLength ? bytes.buffer : bytes.buffer.slice(0, size);
}
