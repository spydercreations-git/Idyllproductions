// Login for the admin panel. The password lives only in Netlify (ADMIN_PASSWORD).
// Changing it there (and redeploying) signs everyone out.
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { isLocal } from './store.mjs';

const COOKIE = 'idyll_admin';
const DAYS = 7;
export const MIN_PASSWORD = 12;

const hash = (value) => createHash('sha256').update(value).digest();
const same = (a, b) => timingSafeEqual(hash(a), hash(b));
const password = () => process.env.ADMIN_PASSWORD || '';
const sign = (expires) => createHmac('sha256', hash(`idyll-admin:${password()}`)).update(String(expires)).digest('hex');

export const hasPassword = () => password().length >= MIN_PASSWORD;
export const passwordMatches = (attempt) => hasPassword() && same(String(attempt), password());

const cookie = (value, seconds) => `${COOKIE}=${value}; Path=/api; Max-Age=${seconds}; HttpOnly; Secure; SameSite=Strict`;
export const loginCookie = () => {
  const expires = Date.now() + DAYS * 86400000;
  return cookie(`${expires}.${sign(expires)}`, DAYS * 86400);
};
export const logoutCookie = () => cookie('', 0);

export function isAdmin(request) {
  if (isLocal()) return true; // localhost only, see vite.config.ts
  if (!hasPassword()) return false;
  const value = (request.headers.get('cookie') || '').split(/;\s*/).find((part) => part.startsWith(`${COOKIE}=`))?.slice(COOKIE.length + 1) || '';
  const [expires, signature] = value.split('.');
  return Boolean(signature) && Number(expires) > Date.now() && same(signature, sign(expires));
}

/** Refuses changes that another website tries to send from an admin's browser */
export const fromOurSite = (request) => {
  const origin = request.headers.get('origin');
  return !origin || origin === new URL(request.url).origin;
};

export const answer = (status, body, headers = {}) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } });
