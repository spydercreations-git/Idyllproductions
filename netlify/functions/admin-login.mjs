import { answer, fromOurSite, hasPassword, loginCookie, logoutCookie, passwordMatches } from '../lib/session.mjs';

export default async (request) => {
  if (!fromOurSite(request)) return answer(403, { ok: false });
  if (request.method === 'DELETE') return answer(200, { ok: true }, { 'Set-Cookie': logoutCookie() });
  if (request.method !== 'POST') return answer(405, { ok: false });
  if (!hasPassword()) return answer(503, { ok: false, reason: 'no-password' });
  const { password } = await request.json().catch(() => ({}));
  if (!passwordMatches(password ?? '')) return answer(401, { ok: false, reason: 'wrong' });
  return answer(200, { ok: true }, { 'Set-Cookie': loginCookie() });
};

export const config = {
  path: '/api/admin/login',
  rateLimit: { windowLimit: 5, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
