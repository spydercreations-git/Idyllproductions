// Client photos and logos uploaded in the admin panel
import { createHash } from 'node:crypto';
import { answer, fromOurSite, isAdmin } from '../lib/session.mjs';
import { readBytes, writeBytes } from '../lib/store.mjs';

const MAX = 1_000_000;
const TYPES = { png: 'image/png', webp: 'image/webp', jpg: 'image/jpeg' };

// Goes by the file's first bytes, not by what the browser says it is
const kindOf = (b) => {
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return 'png';
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'jpg';
  if (String.fromCharCode(...b.slice(0, 4), ...b.slice(8, 12)) === 'RIFFWEBP') return 'webp';
  return null;
};

export default async (request) => {
  const id = new URL(request.url).pathname.replace(/^\/api\/media\/?/, '');

  if (request.method === 'GET') {
    const match = id.match(/^[0-9a-f]{32}\.(png|webp|jpg)$/);
    const bytes = match && (await readBytes(`media-${id}`));
    if (!bytes) return new Response('Not found', { status: 404 });
    return new Response(bytes, {
      headers: {
        'Content-Type': TYPES[match[1]],
        'X-Content-Type-Options': 'nosniff',
        'Cache-Control': 'public, max-age=31536000, immutable', // the name changes whenever the picture does
      },
    });
  }

  if (request.method !== 'POST' || id) return answer(405, { ok: false });
  if (!isAdmin(request)) return answer(401, { ok: false });
  if (!fromOurSite(request)) return answer(403, { ok: false });
  if (Number(request.headers.get('content-length')) > MAX) return answer(413, { ok: false });
  const bytes = new Uint8Array(await request.arrayBuffer());
  const kind = bytes.length <= MAX && kindOf(bytes);
  if (!kind) return answer(415, { ok: false });
  const name = `${createHash('sha256').update(bytes).digest('hex').slice(0, 32)}.${kind}`;
  await writeBytes(`media-${name}`, bytes);
  return answer(200, { ok: true, url: `/api/media/${name}` });
};

export const config = { path: ['/api/media', '/api/media/*'] };
