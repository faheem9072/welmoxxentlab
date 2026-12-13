const DEFAULT_PIN_HASH =
  '7ad6d631e920d7908ba1be52a766e91a5fd89f78efd03d05f4de078428204e2e';

function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

async function sha256Hex(value: string): Promise<string> {
  const encoded = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', encoded);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function timingSafeHexEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  const encoder = new TextEncoder();
  const bufA = encoder.encode(a);
  const bufB = encoder.encode(b);
  const subtle = crypto.subtle as SubtleCrypto & {
    timingSafeEqual?: (x: BufferSource, y: BufferSource) => boolean;
  };
  if (typeof subtle.timingSafeEqual === 'function') {
    return subtle.timingSafeEqual(bufA, bufB);
  }
  let diff = 0;
  for (let i = 0; i < bufA.length; i++) {
    diff |= bufA[i] ^ bufB[i];
  }
  return diff === 0;
}

async function getStoredPinHash(db: D1Database): Promise<string> {
  const row = await db
    .prepare('SELECT admin_pin FROM site_store WHERE id = ?')
    .bind('main')
    .first<{ admin_pin: string }>();
  return row?.admin_pin || DEFAULT_PIN_HASH;
}

async function verifyPin(db: D1Database, pin: string): Promise<boolean> {
  if (!pin) return false;
  const [candidateHash, storedHash] = await Promise.all([
    sha256Hex(pin),
    getStoredPinHash(db),
  ]);
  return timingSafeHexEqual(candidateHash, storedHash);
}

function decodeBase64Bytes(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export default {
  async fetch(
    request: Request,
    env: Env,
    ctx: ExecutionContext
  ): Promise<Response> {
    const url = new URL(request.url);
    const { pathname } = url;

    try {
      if (pathname === '/api/auth' && request.method === 'POST') {
        const body = (await request.json().catch(() => ({}))) as {
          pin?: string;
        };
        const ok = await verifyPin(env.DB, String(body.pin || '').trim());
        return jsonResponse({ ok }, ok ? 200 : 401);
      }

      if (pathname === '/api/store' && request.method === 'GET') {
        const row = await env.DB.prepare(
          'SELECT payload FROM site_store WHERE id = ?'
        )
          .bind('main')
          .first<{ payload: string }>();

        if (!row) {
          return jsonResponse({ exists: false });
        }
        return jsonResponse({ exists: true, data: JSON.parse(row.payload) });
      }

      if (pathname === '/api/store' && request.method === 'POST') {
        const pin = (request.headers.get('X-Admin-Pin') || '').trim();
        if (!(await verifyPin(env.DB, pin))) {
          return jsonResponse({ error: 'Unauthorized' }, 401);
        }

        const body = (await request.json().catch(() => null)) as Record<
          string,
          unknown
        > | null;
        if (!body || !Array.isArray(body.bottles) || !Array.isArray(body.boxes)) {
          return jsonResponse({ error: 'Invalid store payload' }, 400);
        }

        const newAdminPin =
          typeof body.newAdminPin === 'string' ? body.newAdminPin.trim() : '';
        const cleanPayload = { ...body };
        delete cleanPayload.newAdminPin;

        const nextPinHash = newAdminPin
          ? await sha256Hex(newAdminPin)
          : await getStoredPinHash(env.DB);

        await env.DB.prepare(
          `INSERT INTO site_store (id, payload, admin_pin, updated_at)
           VALUES (?, ?, ?, ?)
           ON CONFLICT(id) DO UPDATE SET
             payload = excluded.payload,
             admin_pin = excluded.admin_pin,
             updated_at = excluded.updated_at`
        )
          .bind(
            'main',
            JSON.stringify(cleanPayload),
            nextPinHash,
            new Date().toISOString()
          )
          .run();

        return jsonResponse({ ok: true });
      }

      if (pathname === '/api/upload' && request.method === 'POST') {
        const pin = (request.headers.get('X-Admin-Pin') || '').trim();
        if (!(await verifyPin(env.DB, pin))) {
          return jsonResponse({ error: 'Unauthorized' }, 401);
        }

        const body = (await request.json().catch(() => ({}))) as {
          dataUrl?: string;
        };
        const dataUrl = String(body.dataUrl || '');
        const match =
          /^data:(image\/(?:png|jpeg|jpg|webp|gif));base64,([A-Za-z0-9+/=]+)$/i.exec(
            dataUrl
          );
        if (!match) {
          return jsonResponse({ error: 'Unsupported image format' }, 400);
        }

        const contentType = match[1].toLowerCase();
        const base64Data = match[2];
        if (base64Data.length > 1_200_000) {
          return jsonResponse(
            { error: 'Image too large after compression' },
            413
          );
        }

        const mediaId = crypto.randomUUID();
        await env.DB.prepare(
          `INSERT INTO media_assets (id, content_type, data_base64, created_at)
           VALUES (?, ?, ?, ?)`
        )
          .bind(mediaId, contentType, base64Data, new Date().toISOString())
          .run();

        return jsonResponse({ url: `/api/media/${mediaId}` });
      }

      if (pathname.startsWith('/api/media/') && request.method === 'GET') {
        const mediaId = pathname.slice('/api/media/'.length).trim();
        if (!mediaId) {
          return new Response('Not Found', { status: 404 });
        }

        const edgeCache = caches.default;
        const cacheKey = new Request(url.toString(), { method: 'GET' });
        const cached = await edgeCache.match(cacheKey);
        if (cached) {
          return cached;
        }

        const row = await env.DB.prepare(
          'SELECT content_type, data_base64 FROM media_assets WHERE id = ?'
        )
          .bind(mediaId)
          .first<{ content_type: string; data_base64: string }>();

        if (!row) {
          return new Response('Not Found', { status: 404 });
        }

        const bytes = decodeBase64Bytes(row.data_base64);
        const mediaResponse = new Response(bytes, {
          status: 200,
          headers: {
            'Content-Type': row.content_type,
            'Cache-Control': 'public, max-age=31536000, immutable',
          },
        });
        ctx.waitUntil(edgeCache.put(cacheKey, mediaResponse.clone()));
        return mediaResponse;
      }

      return env.ASSETS.fetch(request);
    } catch (err) {
      console.error(
        JSON.stringify({
          route: pathname,
          message: err instanceof Error ? err.message : 'Worker error',
        })
      );
      return jsonResponse({ error: 'Internal server error' }, 500);
    }
  },
};
