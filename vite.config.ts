import path from 'path';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

// Runs the same functions on localhost that Netlify runs on the live site.
// Admin changes made here are saved in .local-content on this computer and never reach the live site.
const functions = (key?: string): Plugin => ({
  name: 'idyll-functions',
  configureServer(server) {
    if (key) process.env.RESEND_API_KEY = key;
    process.env.IDYLL_LOCAL_STORE = path.resolve(__dirname, '.local-content');
    const load = (url: string): Promise<{ default: (request: Request) => Promise<Response> }> | null => {
      if (url === '/api/send-form') return import('./netlify/functions/send-form.mjs');
      if (url === '/api/admin/login') return import('./netlify/functions/admin-login.mjs');
      if (url === '/api/content' || url === '/api/admin/content') return import('./netlify/functions/content.mjs');
      if (/^\/api\/media(\/|$)/.test(url)) return import('./netlify/functions/media.mjs');
      return null;
    };
    server.middlewares.use(async (req, res, next) => {
      const url = (req.url || '').split('?')[0];
      const found = load(url);
      if (!found) return next();
      // No password is needed on localhost, so other devices on the same wifi must not get in
      const thisComputer = /^(::1|127\.|::ffff:127\.)/.test(req.socket.remoteAddress || '');
      if (!thisComputer && (url.startsWith('/api/admin') || (url.startsWith('/api/media') && req.method !== 'GET'))) {
        res.statusCode = 403;
        return res.end();
      }
      try {
        const chunks: Buffer[] = [];
        for await (const chunk of req) chunks.push(chunk as Buffer);
        const { default: handler } = await found;
        const headers = new Headers();
        for (const [name, value] of Object.entries(req.headers)) if (typeof value === 'string') headers.set(name, value);
        const reply = await handler(
          new Request(`http://${req.headers.host}${req.url}`, {
            method: req.method,
            headers,
            body: req.method === 'GET' || req.method === 'HEAD' ? undefined : Buffer.concat(chunks),
          })
        );
        res.statusCode = reply.status;
        reply.headers.forEach((value, name) => res.setHeader(name, value));
        res.end(Buffer.from(await reply.arrayBuffer()));
      } catch (error) {
        console.error(error);
        res.statusCode = 500;
        res.end();
      }
    });
  },
});

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
        watch: { ignored: ['**/.local-content/**'] },
      },
      plugins: [react(), functions(env.RESEND_API_KEY)],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
