// Login for the admin panel: a code by email, only for the addresses below. No password anywhere.
// Everything is signed with a key made from RESEND_API_KEY, so changing that key logs everyone out.
import { createHash, createHmac, randomBytes, randomInt, timingSafeEqual } from 'node:crypto';
import { isLocal } from './store.mjs';

const ADMINS = ['harsh@idyllproductions.com', 'team@idyllproductions.com'];
const SESSION = 'idyll_admin';
const CHALLENGE = 'idyll_code';
const DAYS = 7;
export const MINUTES = 10; // how long a code works

const hash = (value) => createHash('sha256').update(value).digest();
const same = (a, b) => timingSafeEqual(hash(a), hash(b));
const sign = (...parts) => createHmac('sha256', hash(`idyll-admin:${process.env.RESEND_API_KEY}`)).update(JSON.stringify(parts)).digest('hex');

export const cleanEmail = (value) => String(value ?? '').trim().toLowerCase().slice(0, 200);
export const mayLogIn = (email) => ADMINS.includes(email);

const cookie = (name, value, seconds) => `${name}=${value}; Path=/api; Max-Age=${seconds}; HttpOnly; Secure; SameSite=Strict`;
const readCookie = (request, name) =>
  (request.headers.get('cookie') || '').split(/;\s*/).find((part) => part.startsWith(`${name}=`))?.slice(name.length + 1) || '';

/** A new code, and the cookie that ties it to this browser. The cookie can't be used to work out the code. */
export function newCode(email) {
  const code = String(randomInt(0, 10 ** 10)).padStart(10, '0');
  const expires = Date.now() + MINUTES * 60000;
  const nonce = randomBytes(16).toString('hex');
  return { code, cookie: cookie(CHALLENGE, `${expires}.${nonce}.${sign('code', email, expires, nonce, code)}`, MINUTES * 60) };
}

export function codeMatches(request, email, input) {
  const code = String(input ?? '').replace(/\D/g, '');
  const [expires, nonce, signature] = readCookie(request, CHALLENGE).split('.');
  return mayLogIn(email) && code.length === 10 && Boolean(signature) && Number(expires) > Date.now() && same(signature, sign('code', email, Number(expires), nonce, code));
}

export const loginCookies = (email) => {
  const expires = Date.now() + DAYS * 86400000;
  const who = Buffer.from(email).toString('base64url');
  return [cookie(SESSION, `${expires}.${who}.${sign('session', email, expires)}`, DAYS * 86400), cookie(CHALLENGE, '', 0)];
};
export const logoutCookies = () => [cookie(SESSION, '', 0), cookie(CHALLENGE, '', 0)];

export function isAdmin(request) {
  if (isLocal()) return true; // localhost only, see vite.config.ts
  if (!process.env.RESEND_API_KEY) return false;
  const [expires, who, signature] = readCookie(request, SESSION).split('.');
  if (!signature || !(Number(expires) > Date.now())) return false;
  const email = Buffer.from(who, 'base64url').toString();
  return mayLogIn(email) && same(signature, sign('session', email, Number(expires)));
}

/** Refuses changes that another website tries to send from an admin's browser */
export const fromOurSite = (request) => {
  const origin = request.headers.get('origin');
  return !origin || origin === new URL(request.url).origin;
};

export const answer = (status, body, headers = {}, cookies = []) => {
  const response = Response.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } });
  for (const value of cookies) response.headers.append('Set-Cookie', value);
  return response;
};
