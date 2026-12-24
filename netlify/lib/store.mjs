// Live site: Netlify Blobs. On localhost: plain files in .local-content, so testing never touches the live site.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const LOCAL = () => (process.env.NETLIFY ? '' : process.env.IDYLL_LOCAL_STORE || '');
export const isLocal = () => Boolean(LOCAL());

const blobs = async () => (await import('@netlify/blobs')).getStore({ name: 'site-content', consistency: 'strong' });
const file = (key) => path.join(LOCAL(), key.replace(/[^\w.-]/g, '_'));

export async function readJson(key) {
  if (!isLocal()) return (await blobs()).get(key, { type: 'json' });
  return readFile(file(key), 'utf8').then(JSON.parse).catch((error) => (error.code === 'ENOENT' ? null : Promise.reject(error)));
}

export async function writeJson(key, value) {
  if (!isLocal()) return (await blobs()).setJSON(key, value);
  await mkdir(LOCAL(), { recursive: true });
  await writeFile(file(key), JSON.stringify(value, null, 2));
}

export async function readBytes(key) {
  if (!isLocal()) return (await blobs()).get(key, { type: 'arrayBuffer' });
  return readFile(file(key)).catch((error) => (error.code === 'ENOENT' ? null : Promise.reject(error)));
}

export async function writeBytes(key, bytes) {
  if (!isLocal()) return (await blobs()).set(key, bytes);
  await mkdir(LOCAL(), { recursive: true });
  await writeFile(file(key), Buffer.from(bytes));
}
