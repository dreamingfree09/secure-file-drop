/* Legacy bounded-upload recovery. No upload, delete, metadata or link writes. */
(() => {
  'use strict';
  const uuid = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;
  const hex = /^[a-f0-9]{64}$/;
  // WebCrypto requires a complete buffer. Never allocate one for a large legacy
  // file; its uncertain outcome stays unconfirmed. Resumable uploads are separate.
  const digestLimit = 32 * 1024 * 1024;
  function active(current, signal) {
    if (!current() || signal?.aborted) throw new DOMException('Session changed', 'AbortError');
  }
  async function reconcile({id, file, request, current, signal}) {
    active(current, signal);
    if (!uuid.test(id) || !Number.isSafeInteger(file.size) || file.size < 0) return 'unconfirmed';
    for (let attempt = 0; attempt < 3; attempt++) {
      active(current, signal);
      const controller = new AbortController();
      const abort = () => controller.abort();
      signal?.addEventListener('abort', abort, {once: true});
      const timer = setTimeout(abort, 5000);
      let row;
      try {
        const response = await request('/user/files/' + id, {cache:'no-store', signal:controller.signal});
        active(current, signal);
        if (!response.ok) return 'unconfirmed';
        row = await response.json();
        active(current, signal);
        if (controller.signal.aborted) return 'unconfirmed';
      } catch {
        active(current, signal);
        return 'unconfirmed';
      } finally {
        clearTimeout(timer);
        signal?.removeEventListener('abort', abort);
      }
      if (!row || row.id !== id || !Number.isSafeInteger(row.size_bytes) || row.size_bytes !== file.size) return 'unconfirmed';
      if (row.status === 'failed') return 'failed';
      if (row.status === 'hashed' || row.status === 'ready') {
        if (!hex.test(row.sha256_hex) || file.size > digestLimit || !globalThis.crypto?.subtle) return 'unconfirmed';
        try {
          const bytes = await file.arrayBuffer();
          active(current, signal);
          if (bytes.byteLength !== file.size) return 'unconfirmed';
          const digest = await crypto.subtle.digest('SHA-256', bytes);
          active(current, signal);
          const expected = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2,'0')).join('');
          return expected === row.sha256_hex ? 'confirmed' : 'unconfirmed';
        } catch {
          active(current, signal);
          return 'unconfirmed';
        }
      }
      if (row.status !== 'pending' && row.status !== 'stored') return 'unconfirmed';
      if (attempt < 2) await new Promise(resolve => setTimeout(resolve, 250));
    }
    active(current, signal);
    return 'pending';
  }
  const api = {reconcile};
  if (typeof module !== 'undefined') module.exports = api;
  else globalThis.SFDUploadRecovery = api;
})();
