import { answer, fromOurSite, isAdmin } from '../lib/session.mjs';
import { readJson, writeJson } from '../lib/store.mjs';
import { EMPTY_CONTENT, cleanContent, publicContent } from '../../shared/content.mjs';

const KEY = 'content';
const PREVIOUS = 'content-previous'; // for "Undo last save"

export default async (request) => {
  const { pathname } = new URL(request.url);

  // What the website itself reads. Kept close to visitors for up to a minute, so it stays fast.
  if (pathname === '/api/content') {
    if (request.method !== 'GET') return answer(405, { ok: false });
    const content = (await readJson(KEY)) || EMPTY_CONTENT;
    return answer(200, publicContent(content), {
      'Cache-Control': 'public, max-age=0, must-revalidate',
      'Netlify-CDN-Cache-Control': 'public, max-age=60, stale-while-revalidate=600',
    });
  }

  if (!isAdmin(request)) return answer(401, { ok: false });
  const current = (await readJson(KEY)) || EMPTY_CONTENT;

  if (request.method === 'GET') return answer(200, { content: current, canUndo: Boolean(await readJson(PREVIOUS)) });
  if (!fromOurSite(request)) return answer(403, { ok: false });

  const save = async (next) => {
    const content = { ...cleanContent(next), version: current.version + 1 };
    await writeJson(PREVIOUS, current);
    await writeJson(KEY, content);
    return answer(200, { content, canUndo: true });
  };

  if (request.method === 'PUT') {
    const body = await request.text();
    if (body.length > 1_000_000) return answer(413, { ok: false });
    let input;
    try {
      input = JSON.parse(body);
    } catch {
      return answer(400, { ok: false });
    }
    // Someone else saved in the meantime: don't silently overwrite their work
    if (input?.version !== current.version) return answer(409, { ok: false });
    return save(input);
  }

  // Undo: the last two versions swap places, so undoing twice brings the change back
  if (request.method === 'POST') {
    const previous = await readJson(PREVIOUS);
    return previous ? save(previous) : answer(404, { ok: false });
  }

  return answer(405, { ok: false });
};

export const config = { path: ['/api/content', '/api/admin/content'] };
